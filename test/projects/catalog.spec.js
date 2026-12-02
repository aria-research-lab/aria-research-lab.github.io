const fs = require("fs");
const path = require("path");
const { test: base, expect } = require("@playwright/test");

const siteDir = path.resolve(process.env.SITE_DIR || path.join(__dirname, "../../_site"));
const origin = "https://aria-research-lab.github.io";
const contentTypes = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", json: "application/json" };

/* Serves the build at its production address, so URLs are tested as published. Other hosts are blocked. */
const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(`${error.message} ${error.stack}`));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      let file = path.join(siteDir, decodeURIComponent(url.pathname));
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: "" });
      return route.fulfill({ body: fs.readFileSync(file), contentType: contentTypes[path.extname(file).slice(1)] || "application/octet-stream" });
    });
    await use(page);
    // Scripts from other hosts are blocked here, so only the catalog's own errors count.
    expect(errors.filter((error) => error.includes("project-catalog.js"))).toEqual([]);
  },
});

const visible = (page) => page.locator("[data-pc-card]:not([hidden])").evaluateAll((cards) => cards.map((card) => card.id));
const all = (page) => page.locator("[data-pc-card]").evaluateAll((cards) => cards.map((card) => ({ id: card.id, ...card.dataset })));
const search = async (page, text) => {
  await page.locator('input[name="q"]').fill(text);
  return visible(page);
};
const openFilters = async (page) => {
  const more = page.locator("[data-pc-more]");
  if ((await more.isVisible()) && (await more.getAttribute("aria-expanded")) === "false") await more.click();
};

test.beforeEach(async ({ page }) => {
  await page.goto("/projects/");
});

test.describe("search", () => {
  test("an exact project name comes first", async ({ page }) => {
    for (const card of await all(page)) expect((await search(page, card.name))[0], card.name).toBe(card.id);
  });

  // [query, first result (or null for any order), other results that must be present]
  const queries = [
    ["SS CMPE", "ss-cmpe", []],
    ["captain cook", "captaincook4d", []],
    ["Learning to Condition", "l2c", []],
    ["Inference Time Optimization using SELF-Supervised Loss", "itself", []],
    ["OAUAI", "sine", []],
    ["Neural Network Approximators for Marginal MAP in Probabilistic Circuits", "ssmp", []],
    ["marginal MAP", null, ["ssmp", "neupi"]],
    ["MMAP", null, ["ssmp"]],
    ["most probable explanation", null, ["neupi", "sine", "itself", "l2c"]],
    ["mistake detection", null, ["captaincook4d"]],
    ["egocentric video", "captaincook4d", []],
    ["influence maximization", "relink", []],
    ["NeurIPS 2025", null, ["l2c"]],
    ["PyTorch", null, ["neupi", "sine", "itself", "ssmp"]],
    ["experiment guide", null, ["sine", "ss-cmpe"]],
    ["NeuPI", "neupi", ["itself", "ssmp", "sine", "ss-cmpe"]],
    ["influense maximization", "relink", []],
  ];
  for (const [query, first, others] of queries)
    test(`finds "${query}"`, async ({ page }) => {
      const found = await search(page, query);
      if (first) expect(found[0]).toBe(first);
      expect(found).toEqual(expect.arrayContaining(others));
      expect(found.length).toBeLessThan((await all(page)).length);
    });

  test("a year belongs to the venue before it", async ({ page }) => {
    const cards = await all(page);
    for (const pair of new Set(cards.flatMap((card) => card.venues.split("|").filter((venue) => /^\w+ \d{4}$/.test(venue))))) {
      const expected = cards.filter((card) => card.venues.split("|").includes(pair)).map((card) => card.id);
      expect(await search(page, pair), pair).toEqual(expect.arrayContaining(expected));
    }
    expect(await search(page, "AISTATS 2030")).toEqual([]);
  });

  test("every example search finds something", async ({ page }) => {
    for (const example of await page.locator("[data-pc-example]").evaluateAll((links) => links.map((link) => link.dataset.pcExample)))
      expect((await search(page, example)).length, example).toBeGreaterThan(0);
  });

  test("no results, then reset", async ({ page }) => {
    expect(await search(page, "zzzzqqqq")).toEqual([]);
    await expect(page.locator("[data-pc-empty]")).toBeVisible();
    await page.locator("[data-pc-empty] [data-pc-clear]").click();
    expect(await visible(page)).toHaveLength((await all(page)).length);
    await expect(page.locator('input[name="q"]')).toBeFocused();
    expect(page.url()).toBe(`${origin}/projects/`);
  });
});

test.describe("filters", () => {
  test("type and resource counts match what they show", async ({ page }) => {
    await openFilters(page);
    const cards = await all(page);
    for (const link of await page.locator("[data-pc-type]").all()) {
      const type = await link.getAttribute("data-pc-type");
      const expected = cards.filter((card) => !type || card.types.includes(`|${type}|`)).map((card) => card.id);
      await expect(link.locator(".pc-count")).toHaveText(String(expected.length));
      if (!type) continue;
      await link.click();
      expect((await visible(page)).sort()).toEqual(expected.sort());
      await link.click();
    }
    for (const button of await page.locator("[data-pc-has]").all()) {
      const kind = await button.getAttribute("data-pc-has");
      const expected = cards.filter((card) => card.has.includes(`|${kind}|`)).map((card) => card.id);
      await expect(button.locator(".pc-count")).toHaveText(String(expected.length));
      await button.click();
      expect((await visible(page)).sort()).toEqual(expected.sort());
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await button.click();
    }
  });

  test("filters combine, show in the URL, and can be removed one by one", async ({ page }) => {
    await page.goto("/projects/?type=algorithm&has=code,demo&task=mpe&q=neural");
    const expected = (await all(page))
      .filter(
        (card) => card.types.includes("|algorithm|") && card.has.includes("|code|") && card.has.includes("|demo|") && card.tasks.includes("|mpe|")
      )
      .map((card) => card.id);
    const found = await visible(page);
    expect(found.length).toBeGreaterThan(0);
    expect(expected).toEqual(expect.arrayContaining(found));
    await expect(page.locator("[data-pc-count]")).toHaveText(`${found.length} of ${(await all(page)).length} projects`);
    await expect(page.locator(".pc-chip")).toHaveCount(4);
    await page.locator(".pc-chip", { hasText: "neural" }).click();
    expect(page.url()).toBe(`${origin}/projects/?type=algorithm&has=code,demo&task=mpe`);
    expect((await visible(page)).sort()).toEqual(expected.sort());
  });

  test("the area and task menus can be opened and used", async ({ page }) => {
    await openFilters(page);
    const cards = await all(page);
    for (const [name, field] of [
      ["area", "areas"],
      ["task", "tasks"],
    ]) {
      const menu = page.locator(`select[name="${name}"]`);
      await expect(menu).toBeVisible();
      for (const value of await menu.locator("option").evaluateAll((options) => options.map((option) => option.value).filter(Boolean))) {
        await menu.selectOption(value);
        const expected = cards.filter((card) => card[field].includes(`|${value}|`)).map((card) => card.id);
        expect(expected.length, value).toBeGreaterThan(0);
        expect((await visible(page)).sort(), value).toEqual(expected.sort());
      }
      await menu.selectOption("");
    }
  });

  test("unknown values in the URL are ignored", async ({ page }) => {
    await page.goto("/projects/?type=nope&has=nope&area=nope&task=nope&sort=nope&view=nope#%E0%A4%A");
    expect(await visible(page)).toHaveLength((await all(page)).length);
  });

  test("a task tag starts a new filter", async ({ page }) => {
    await search(page, "SSMP");
    await page.locator('#ssmp [data-pc-task="marginal-map"]').click();
    expect(page.url()).toBe(`${origin}/projects/?task=marginal-map`);
    expect((await visible(page)).sort()).toEqual(["neupi", "ssmp"]);
  });
});

test.describe("order and views", () => {
  test("the featured row is for browsing only", async ({ page }) => {
    const featured = page.locator("[data-pc-featured]");
    const count = await featured.locator("[data-pc-card]").count();
    expect(count).toBeGreaterThan(0);
    await search(page, "MPE");
    await expect(featured).toBeHidden();
    await search(page, "");
    await expect(featured).toBeVisible();
    await expect(featured.locator("[data-pc-card]")).toHaveCount(count);
  });

  test("sorting", async ({ page }) => {
    const cards = await all(page);
    await page.goto("/projects/?sort=name");
    const names = await page.locator("[data-pc-card]").evaluateAll((list) => list.map((card) => card.dataset.name));
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    await page.goto("/projects/?sort=recent");
    const recent = await page.locator("[data-pc-card]").evaluateAll((list) => list.map((card) => Number(card.dataset.recent)));
    expect(recent).toEqual([...recent].sort((a, b) => a - b));
    expect(recent).toHaveLength(cards.length);
  });

  test("grid and list view", async ({ page }) => {
    await page.locator('[data-pc-view="list"]').click();
    expect(page.url()).toBe(`${origin}/projects/?view=list`);
    await expect(page.locator("#neupi .pc-body")).toBeHidden();
    await expect(page.locator("#neupi .pc-link").first()).toBeVisible();
    await page.locator('[data-pc-view=""]').click();
    await expect(page.locator("#neupi .pc-body")).toBeVisible();
  });
});

test.describe("links and sharing", () => {
  test("a card link works although filters hide the card", async ({ page }) => {
    await page.goto("/projects/?q=LEAP#neupi");
    await expect(page.locator("#neupi")).toBeInViewport();
    expect(page.url()).toBe(`${origin}/projects/#neupi`);

    // Following a relation inside the filtered page, then going back.
    await page.goto("/projects/?task=constrained-mpe&has=reproduce");
    expect(await visible(page)).toEqual(["ss-cmpe"]);
    await page.locator('#ss-cmpe .pc-relation a[href="#neupi"]').click();
    await expect(page.locator("#neupi")).toBeInViewport();
    expect(await visible(page)).toHaveLength((await all(page)).length);
    await page.goBack();
    await expect(page.locator("[data-pc-card]:not([hidden])")).toHaveCount(1);
    expect(page.url()).toBe(`${origin}/projects/?task=constrained-mpe&has=reproduce`);
  });

  test("every relation on a card points to a card", async ({ page }) => {
    const ids = (await all(page)).map((card) => card.id);
    const targets = await page.locator(".pc-relation a").evaluateAll((links) => links.map((link) => link.getAttribute("href").slice(1)));
    expect(targets.length).toBeGreaterThan(0);
    expect(ids).toEqual(expect.arrayContaining(targets));
  });

  test("back and forward restore filters", async ({ page }) => {
    await page.locator('[data-pc-type="dataset"]').click();
    await page.locator('[data-pc-type="algorithm"]').click();
    const algorithms = await visible(page);
    await page.goBack();
    await expect(page.locator('[data-pc-type="dataset"]')).toHaveAttribute("aria-current", "true");
    expect(await visible(page)).toEqual(["captaincook4d"]);
    await page.goForward();
    await expect(page.locator('[data-pc-type="algorithm"]')).toHaveAttribute("aria-current", "true");
    expect(await visible(page)).toEqual(algorithms);
  });

  test("copies a project link and a clean BibTeX entry", async ({ page }) => {
    await page.locator("#sine .pc-permalink").click();
    await expect(page.locator(".pc-toast")).toHaveText("Link copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${origin}/projects/#sine`);
    await page.locator("#sine [data-pc-copy]").click();
    await expect(page.locator(".pc-toast")).toHaveText("BibTeX copied");
    const bibtex = await page.evaluate(() => navigator.clipboard.readText());
    expect(bibtex).toMatch(/^@inproceedings\{pmlr-v258-arya25a,\n {2}/);
    expect(bibtex.trim()).toMatch(/\n\}$/);
    // Fields that only this website uses must not reach a reader's bibliography.
    for (const entry of await page.locator("[data-pc-copy]").evaluateAll((links) => links.map((link) => link.dataset.pcCopy)))
      expect(entry).not.toMatch(/\b(code|library|website|preview|tldr|tags|selected|status|abbr)\s*=/);
  });

  test("figures enlarge and close with Escape", async ({ page }) => {
    await page.locator("#sine a.pc-figure").click();
    const dialog = page.locator("[data-pc-zoom-dialog]");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toHaveAttribute("alt", /.+/);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.locator("#sine a.pc-figure")).toBeFocused();
  });
});

test.describe("accessibility and layout", () => {
  test("controls have names, and ids are unique", async ({ page }) => {
    const unnamed = await page
      .locator("[data-pc-catalog] :is(a, button)")
      .evaluateAll((controls) =>
        controls
          .filter((control) => !(control.getAttribute("aria-label") || control.textContent).trim())
          .map((control) => control.outerHTML.slice(0, 120))
      );
    expect(unnamed).toEqual([]);
    const ids = await page.locator("[data-pc-catalog] [id]").evaluateAll((elements) => elements.map((element) => element.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("works with the keyboard and shows focus", async ({ page }) => {
    await page.locator('input[name="q"]').focus();
    await page.keyboard.type("sine");
    expect((await visible(page))[0]).toBe("sine");
    const type = page.locator('[data-pc-type="algorithm"]');
    await type.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    expect(await type.evaluate((element) => element.matches(":focus-visible") && getComputedStyle(element).outlineStyle)).not.toBe("none");
    await page.keyboard.press("Enter");
    await expect(type).toHaveAttribute("aria-current", "true");
  });

  test("no sideways scrolling, and touch targets are at least 24px", async ({ page }) => {
    for (const address of ["/projects/", "/projects/?view=list", "/projects/sine/", "/projects/neupi/"]) {
      await page.goto(address);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), address).toBeLessThanOrEqual(0);
    }
    await page.goto("/projects/");
    await openFilters(page);
    const small = await page
      .locator("[data-pc-catalog] :is(button, select, .pc-link, .pc-permalink, .pc-tasks a, .pc-pubs a, .pc-type-link)")
      .evaluateAll((controls) =>
        controls
          .map((control) => ({ text: control.textContent.trim().slice(0, 40), box: control.getBoundingClientRect() }))
          .filter(({ box }) => box.width && (box.height < 23.5 || box.width < 23.5))
          .map(({ text, box }) => `${text} ${box.width}x${box.height}`)
      );
    expect(small).toEqual([]);
  });
});

test("without JavaScript every project and its links are listed", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.setContent(fs.readFileSync(path.join(siteDir, "projects/index.html"), "utf8"), { waitUntil: "domcontentloaded" });
  const count = await page.locator("[data-pc-card]").count();
  expect(count).toBeGreaterThan(0);
  expect(await page.locator("[data-pc-card] .pc-links").count()).toBe(count);
  await context.close();
});
