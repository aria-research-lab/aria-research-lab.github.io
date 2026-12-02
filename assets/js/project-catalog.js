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

  /* ---------- Enlarged figures ---------- */

  var zoom = document.querySelector("[data-pc-zoom-dialog]");

  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-pc-zoom]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || !zoom || !zoom.showModal) return;
    event.preventDefault();
    var image = zoom.querySelector("img");
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    zoom.querySelector("p").textContent = image.alt;
    zoom.showModal();
  });

  if (zoom)
    zoom.addEventListener("click", function (event) {
      if (event.target === zoom) zoom.close();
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
  var hasButtons = Array.from(root.querySelectorAll("[data-pc-has]"));
  var moreButton = root.querySelector("[data-pc-more]");
  var examplesEl = root.querySelector("[data-pc-examples]");
  var defaultSort = root.querySelector("[data-pc-default-sort]");
  var viewButtons = Array.from(root.querySelectorAll("[data-pc-view]"));
  var KEYS = ["type", "has", "area", "task", "q", "sort", "view"];
  var FILTERS = ["q", "type", "has", "area", "task"];
  var NO_FILTERS = { q: "", type: "", has: "", area: "", task: "" };

  function words(text) {
    return String(text || "")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  }

  function searchable(text) {
    var tokens = words(text);
    return { tokens: new Set(tokens), text: " " + tokens.join(" ") + " ", joined: tokens.join("") };
  }

  var cards = Array.from(root.querySelectorAll("[data-pc-card]")).map(function (el) {
    var data = el.dataset;
    var name = searchable(data.name);
    return {
      el: el,
      featured: featuredGrid.contains(el),
      order: Number(data.order),
      recent: Number(data.recent),
      name: data.name,
      types: data.types,
      has: data.has,
      areas: data.areas,
      tasks: data.tasks,
      venues: data.venues
        .split("|")
        .filter(Boolean)
        .map(function (pair) {
          return words(pair);
        }),
      // Where a word is found decides the order of results.
      fields: [
        { in: name, weight: 30 },
        { in: searchable(data.searchSubtitle), weight: 20 },
        { in: searchable(data.searchTitles), weight: 12 },
        { in: searchable(data.searchTasks), weight: 10 },
        { in: searchable(data.search), weight: 1 },
      ],
    };
  });

  var vocabulary = new Set();
  cards.forEach(function (card) {
    card.fields.forEach(function (field) {
      field.in.tokens.forEach(function (token) {
        vocabulary.add(token);
      });
    });
  });

  /* Words of up to five letters match whole words (or their plural) when any project has that word, so "map" does
     not match "mapping" and "graph" does not match "graphical". Longer words match anywhere, with or without
     hyphens or spaces ("captain cook", "warmstart"). */
  function contains(field, term) {
    if (term.length <= 5 && vocabulary.has(term)) return field.tokens.has(term) || field.tokens.has(term + "s");
    if (term.length <= 3) return field.text.indexOf(" " + term) >= 0;
    return field.text.indexOf(term) >= 0 || (term.length > 5 && field.joined.indexOf(term) >= 0);
  }

  /* Edit distance, where swapping two neighboring letters counts as one edit. */
  function distance(a, b) {
    var rows = [];
    for (var i = 0; i <= a.length; i++) {
      rows[i] = [i];
      for (var j = 1; j <= b.length; j++) {
        if (!i) {
          rows[i][j] = j;
          continue;
        }
        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
    return rows[a.length][b.length];
  }

  /* A word of five letters or more that no project contains becomes the closest known word: one edit away, or two
     for words of eight letters or more. */
  function correct(term) {
    if (term.length < 5 || /\d/.test(term)) return term;
    var found = cards.some(function (card) {
      return card.fields.some(function (field) {
        return contains(field.in, term);
      });
    });
    if (found) return term;
    var best = term;
    var limit = term.length < 8 ? 1 : 2;
    vocabulary.forEach(function (word) {
      if (word.length < 4 || word[0] !== term[0] || Math.abs(word.length - term.length) > limit) return;
      var edits = distance(term, word);
      if (edits <= limit) {
        best = word;
        limit = edits - 1;
      }
    });
    return best;
  }

  /* Returns a function that scores a card, 0 for no match. Every query word must match. A year typed after a venue
     must belong to that venue's paper ("NeurIPS 2026"). */
  function buildScorer(query) {
    var terms = words(query).map(correct);
    var phrase = terms.join(" ");
    var scorer = function (card) {
      if (!terms.length) return 1;
      var total = 0;
      for (var i = 0; i < terms.length; i++) {
        var next = terms[i + 1];
        var best = 0;
        if (/^(19|20)\d\d$/.test(next) && isVenue(terms[i])) {
          best = card.venues.some(function (venue) {
            return venue.indexOf(terms[i]) >= 0 && venue.indexOf(next) >= 0;
          })
            ? 1
            : 0;
        } else {
          card.fields.forEach(function (field) {
            if (contains(field.in, terms[i])) best = Math.max(best, field.weight);
          });
        }
        if (!best) return 0;
        total += best;
      }
      if (terms.length > 1)
        card.fields.forEach(function (field) {
          if (field.in.text.indexOf(" " + phrase + " ") >= 0) total += field.weight * 2;
        });
      if (phrase === words(card.name).join(" ") || phrase.replace(/ /g, "") === words(card.name).join("")) total += 10000;
      return total;
    };
    scorer.corrected = phrase !== words(query).join(" ") ? phrase : "";
    return scorer;
  }

  function isVenue(term) {
    return cards.some(function (card) {
      return card.venues.some(function (venue) {
        return venue.indexOf(term) >= 0;
      });
    });
  }

  /* Several values (`has=code,demo`) must all be present. */
  function has(list, value) {
    return value
      .split(",")
      .filter(Boolean)
      .every(function (item) {
        return list.indexOf("|" + item + "|") >= 0;
      });
  }

  /* ---------- State and URL ---------- */

  var state = {};

  function known(key, value) {
    if (!value) return "";
    if (key === "q") return value.slice(0, 200);
    if (key === "view") return value === "list" ? "list" : "";
    if (key === "has")
      return hasButtons
        .map(function (button) {
          return button.dataset.pcHas;
        })
        .filter(function (kind) {
          return value.split(",").indexOf(kind) >= 0;
        })
        .join(",");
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
    var query = params.toString().replace(/%2C/g, ",");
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
    if (key === "has")
      return hasButtons
        .filter(isOn)
        .map(function (button) {
          return button.querySelector("span").textContent;
        })
        .join(" + ");
    if (key === "q") return "“" + state.q.trim() + "”";
    if (key === "type")
      return typeLinks
        .find(function (link) {
          return link.dataset.pcType === state.type;
        })
        .querySelector("span").textContent;
    return form.elements[key].selectedOptions[0].textContent;
  }

  function isOn(button) {
    return state.has.split(",").indexOf(button.dataset.pcHas) >= 0;
  }

  function isActive(key) {
    return key === "q" ? Boolean(state.q.trim()) : Boolean(state[key]);
  }

  function render() {
    ["q", "area", "task", "sort"].forEach(function (key) {
      if (form.elements[key].value !== state[key]) form.elements[key].value = state[key];
    });
    typeLinks.forEach(function (link) {
      if (link.dataset.pcType === state.type) {
        link.setAttribute("aria-current", "true");
        // On small screens the types scroll sideways; keep the chosen one in view.
        link.parentElement.scrollLeft = link.offsetLeft - link.parentElement.offsetLeft - 48;
      } else link.removeAttribute("aria-current");
    });
    hasButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isOn(button)));
    });
    viewButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.pcView === state.view));
    });
    root.classList.toggle("is-list", state.view === "list");

    var score = buildScorer(state.q);
    var filtered = FILTERS.some(isActive);
    // The featured row is for browsing. Filtering, sorting, and list view use one list.
    var split = !filtered && !state.sort && !state.view;
    var shown = 0;

    cards.forEach(function (card) {
      card.score = score(card);
    });

    function passes(card, changes) {
      var want = Object.assign({}, state, changes);
      return card.score > 0 && has(card.types, want.type) && has(card.has, want.has) && has(card.areas, want.area) && has(card.tasks, want.task);
    }

    // Each count is the number of projects that choosing that option would show with the other filters as they are.
    function setCount(el, changes) {
      var count = cards.filter(function (card) {
        return passes(card, changes);
      }).length;
      el.querySelector(".pc-count").textContent = count;
      el.classList.toggle("is-empty", !count);
    }
    typeLinks.forEach(function (link) {
      setCount(link, { type: link.dataset.pcType });
    });
    hasButtons.forEach(function (button) {
      setCount(button, { has: isOn(button) ? state.has : state.has + "," + button.dataset.pcHas });
    });

    cards
      .slice()
      .sort(function (a, b) {
        if (!state.sort && a.score !== b.score) return b.score - a.score;
        if (state.sort === "name") return a.name.localeCompare(b.name);
        if (state.sort === "recent" && a.recent !== b.recent) return a.recent - b.recent;
        return a.order - b.order;
      })
      .forEach(function (card) {
        var visible = passes(card);
        card.el.hidden = !visible;
        if (visible) shown += 1;
        (split && card.featured ? featuredGrid : grid).appendChild(card.el);
      });

    featured.hidden = !split;
    restTitle.textContent = split ? "More projects" : filtered ? "Matching projects" : "All projects";
    restTitle.hidden = !shown;
    emptyEl.hidden = shown > 0;
    countEl.textContent =
      (filtered ? shown + " of " + cards.length + " projects" : cards.length + " projects") +
      (score.corrected ? " for “" + score.corrected + "”" : "");
    defaultSort.textContent = isActive("q") ? "Best match" : "Recommended";
    examplesEl.hidden = filtered;
    var hiddenFilters = ["has", "area", "task"].filter(isActive).length;
    moreButton.lastChild.textContent = " Filters" + (hiddenFilters ? " (" + hiddenFilters + ")" : "");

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

  hasButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var kind = button.dataset.pcHas;
      update({
        has: known(
          "has",
          isOn(button)
            ? state.has
                .split(",")
                .filter(function (item) {
                  return item !== kind;
                })
                .join(",")
            : state.has + "," + kind
        ),
      });
    });
  });

  moreButton.addEventListener("click", function () {
    moreButton.setAttribute("aria-expanded", String(form.classList.toggle("is-open")));
  });

  // Task tags and example searches start a new search instead of narrowing the current one.
  root.addEventListener("click", function (event) {
    var link = event.target.closest("[data-pc-task], [data-pc-example]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    update(Object.assign({}, NO_FILTERS, { task: link.dataset.pcTask || "", q: link.dataset.pcExample || "" }));
    countEl.focus({ preventScroll: true });
    form.scrollIntoView({ block: "start" });
  });

  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      update({ view: button.dataset.pcView });
    });
  });

  clearButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      update(NO_FILTERS);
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
    // Ids are plain ASCII, so the hash needs no decoding (a malformed one would throw).
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (!target || !target.matches("[data-pc-card]")) return;
    if (target.hidden) {
      Object.assign(state, NO_FILTERS);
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
