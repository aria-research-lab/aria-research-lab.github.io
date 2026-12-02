/* Project catalog: search, filters, sorting, views, shareable URLs, and copy buttons.
   Used by /projects/ and by project detail pages (copy buttons only). See docs/PROJECT-CATALOG.md. */
(function () {
  "use strict";

  /* ---------- Copy buttons (Cite, Copy link) ---------- */

  var liveRegion;

  function announce(message) {
    if (!liveRegion) {
      liveRegion = document.createElement("div");
      liveRegion.className = "pc-toast";
      liveRegion.setAttribute("role", "status");
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = message;
    liveRegion.classList.add("is-visible");
    clearTimeout(announce.timer);
    announce.timer = setTimeout(function () {
      liveRegion.classList.remove("is-visible");
    }, 2200);
  }

  /* The HTML minifier folds attribute line breaks, so put each BibTeX field back on its own line. */
  function formatBibtex(entry) {
    var depth = 0;
    var out = "";
    for (var i = 0; i < entry.length; i++) {
      var char = entry[i];
      if (char === "{") depth += 1;
      if (char === "}") depth -= 1;
      if (char === "," && depth === 1) {
        out += ",\n  ";
        while (/\s/.test(entry[i + 1] || "")) i += 1;
      } else if (char === "}" && depth === 0) {
        out = out.replace(/\s+$/, "") + "\n}";
      } else {
        out += char;
      }
    }
    return out;
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-pc-copy], [data-pc-copy-url]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || !navigator.clipboard) return;
    event.preventDefault();
    var text = link.hasAttribute("data-pc-copy")
      ? formatBibtex(link.getAttribute("data-pc-copy"))
      : location.origin + location.pathname + link.getAttribute("href");
    navigator.clipboard.writeText(text).then(
      function () {
        announce(link.getAttribute("data-pc-done"));
      },
      function () {
        // Clipboard blocked: fall back to the link itself.
        location.href = link.href;
      }
    );
  });

  /* ---------- Catalog ---------- */

  var root = document.querySelector("[data-pc-catalog]");
  if (!root) return;

  var form = root.querySelector("[data-pc-form]");
  var featured = root.querySelector("[data-pc-featured]");
  var featuredGrid = featured.querySelector(".pc-grid");
  var grid = root.querySelector("[data-pc-grid]");
  var restTitle = root.querySelector("[data-pc-rest-title]");
  var countEl = root.querySelector("[data-pc-count]");
  var activeEl = root.querySelector("[data-pc-active]");
  var emptyEl = root.querySelector("[data-pc-empty]");
  var clearButtons = Array.from(root.querySelectorAll("[data-pc-clear]"));
  var typeLinks = Array.from(root.querySelectorAll("[data-pc-type]"));
  var viewButtons = Array.from(root.querySelectorAll("[data-pc-view]"));
  var KEYS = ["type", "area", "task", "q", "sort", "view"];
  var FILTERS = ["q", "type", "area", "task"];

  function words(text) {
    return String(text || "")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  }

  var cards = Array.from(root.querySelectorAll("[data-pc-card]")).map(function (el) {
    var tokens = words(el.dataset.search);
    return {
      el: el,
      featured: featuredGrid.contains(el),
      order: Number(el.dataset.order),
      recent: Number(el.dataset.recent),
      name: el.dataset.name,
      types: el.dataset.types,
      areas: el.dataset.areas,
      tasks: el.dataset.tasks,
      venues: el.dataset.venues
        .split("|")
        .filter(Boolean)
        .map(function (pair) {
          return words(pair).join(" ");
        }),
      tokens: new Set(tokens),
      text: " " + tokens.join(" ") + " ",
    };
  });

  /* Every query word must match. Short words ("MPE", "L2C", "ILP") match whole words when any project has that
     word, so "map" does not match "mapping"; longer words match anywhere. A year typed after a venue must belong
     to that venue's paper ("NeurIPS 2026"). */
  function buildMatcher(query) {
    var terms = words(query);
    var tests = [];
    for (var i = 0; i < terms.length; i++) {
      (function (term, next) {
        var pair = next && /^(19|20)\d\d$/.test(next) ? term + " " + next : "";
        var isVenue =
          pair &&
          cards.some(function (card) {
            return card.venues.some(function (venue) {
              return venue.split(" ").indexOf(term) >= 0;
            });
          });
        if (isVenue) {
          tests.push(function (card) {
            return card.venues.some(function (venue) {
              var parts = venue.split(" ");
              return parts.indexOf(term) >= 0 && parts.indexOf(next) >= 0;
            });
          });
          return;
        }
        var whole =
          term.length <= 3 &&
          cards.some(function (card) {
            return card.tokens.has(term);
          });
        tests.push(function (card) {
          if (whole) return card.tokens.has(term);
          return card.text.indexOf(term.length <= 3 ? " " + term : term) >= 0;
        });
      })(terms[i], terms[i + 1]);
    }
    return function (card) {
      return tests.every(function (test) {
        return test(card);
      });
    };
  }

  function has(list, value) {
    return !value || list.indexOf("|" + value + "|") >= 0;
  }

  /* ---------- State and URL ---------- */

  var state = {};

  function known(key, value) {
    if (!value) return "";
    if (key === "q") return value.slice(0, 200);
    if (key === "view") return value === "list" ? "list" : "";
    if (key === "type")
      return typeLinks.some(function (link) {
        return link.dataset.pcType === value;
      })
        ? value
        : "";
    return Array.from(form.elements[key].options).some(function (option) {
      return option.value === value;
    })
      ? value
      : "";
  }

  function readUrl() {
    var params = new URLSearchParams(location.search);
    KEYS.forEach(function (key) {
      state[key] = known(key, params.get(key));
    });
  }

  function urlFor(next) {
    var params = new URLSearchParams();
    KEYS.forEach(function (key) {
      if (next[key]) params.set(key, next[key]);
    });
    var query = params.toString();
    return location.pathname + (query ? "?" + query : "");
  }

  function update(changes, replace) {
    Object.assign(state, changes);
    var url = urlFor(state);
    if (url !== location.pathname + location.search || location.hash) {
      history[replace ? "replaceState" : "pushState"](null, "", url);
    }
    render();
  }

  /* ---------- Rendering ---------- */

  function labelFor(key) {
    if (key === "q") return "“" + state.q.trim() + "”";
    if (key === "type")
      return typeLinks
        .find(function (link) {
          return link.dataset.pcType === state.type;
        })
        .querySelector("span").textContent;
    return form.elements[key].selectedOptions[0].textContent;
  }

  function isActive(key) {
    return key === "q" ? Boolean(state.q.trim()) : Boolean(state[key]);
  }

  function render() {
    ["q", "area", "task", "sort"].forEach(function (key) {
      if (form.elements[key].value !== state[key]) form.elements[key].value = state[key];
    });
    typeLinks.forEach(function (link) {
      if (link.dataset.pcType === state.type) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    viewButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.pcView === state.view));
    });
    root.classList.toggle("is-list", state.view === "list");

    var matches = buildMatcher(state.q);
    var filtered = FILTERS.some(isActive);
    // The featured row is for browsing. Filtering, sorting, and list view use one list.
    var split = !filtered && !state.sort && !state.view;
    var shown = 0;

    cards
      .slice()
      .sort(function (a, b) {
        if (state.sort === "name") return a.name.localeCompare(b.name);
        if (state.sort === "recent" && a.recent !== b.recent) return a.recent - b.recent;
        return a.order - b.order;
      })
      .forEach(function (card) {
        var visible = has(card.types, state.type) && has(card.areas, state.area) && has(card.tasks, state.task) && matches(card);
        card.el.hidden = !visible;
        if (visible) shown += 1;
        (split && card.featured ? featuredGrid : grid).appendChild(card.el);
      });

    featured.hidden = !split;
    restTitle.textContent = split ? "More projects" : filtered ? "Matching projects" : "All projects";
    restTitle.hidden = !shown;
    emptyEl.hidden = shown > 0;
    countEl.textContent = filtered ? shown + " of " + cards.length + " projects" : cards.length + " projects";

    activeEl.textContent = "";
    FILTERS.filter(isActive).forEach(function (key) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "pc-chip";
      chip.textContent = labelFor(key);
      chip.setAttribute("aria-label", "Remove filter: " + labelFor(key));
      chip.addEventListener("click", function () {
        var change = {};
        change[key] = "";
        update(change);
        form.elements.q.focus({ preventScroll: true });
      });
      activeEl.appendChild(chip);
    });
    clearButtons.forEach(function (button) {
      if (!emptyEl.contains(button)) button.hidden = !filtered;
    });
  }

  /* ---------- Events ---------- */

  typeLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
      event.preventDefault();
      // Selecting the active type again turns it off.
      update({ type: link.dataset.pcType === state.type ? "" : link.dataset.pcType });
    });
  });

  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      update({ view: button.dataset.pcView });
    });
  });

  clearButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      update({ q: "", type: "", area: "", task: "" });
      form.elements.q.focus({ preventScroll: true });
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  form.addEventListener("input", function (event) {
    if (event.target.name === "q") update({ q: event.target.value }, true);
  });

  form.addEventListener("change", function (event) {
    if (event.target.name === "q") return;
    var change = {};
    change[event.target.name] = event.target.value;
    update(change);
  });

  window.addEventListener("popstate", function () {
    readUrl();
    render();
  });

  /* A deep link such as /projects/#neupi must never land on a filtered-out card. */
  function revealHash() {
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || !target.matches("[data-pc-card]")) return;
    if (target.hidden) {
      Object.assign(state, { q: "", type: "", area: "", task: "" });
      history.replaceState(null, "", urlFor(state) + location.hash);
      render();
    }
    target.scrollIntoView();
  }

  readUrl();
  if (
    KEYS.some(function (key) {
      return state[key];
    })
  )
    render();
  document.documentElement.classList.remove("pc-pending");
  revealHash();
  window.addEventListener("hashchange", revealHash);
})();
