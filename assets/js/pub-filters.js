(function () {
  "use strict";

  function slugify(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function parseTags(raw) {
    if (!raw) return [];
    return raw
      .split(",")
      .map(function (t) {
        return t.trim();
      })
      .filter(Boolean);
  }

  // Venue-ranking filter (R02, 2026-12-17): data-core-rank and data-csrankings on each entry come from _data/venues.yml.
  var RANK_OPTIONS = [
    {
      key: "csrankings",
      label: "CSRankings venue",
      test: function (r) {
        return r.csr;
      },
    },
    {
      key: "core-a-star",
      label: "CORE A*",
      test: function (r) {
        return r.core === "A*";
      },
    },
    {
      key: "core-a",
      label: "CORE A",
      test: function (r) {
        return r.core === "A";
      },
    },
    {
      key: "core-b",
      label: "CORE B",
      test: function (r) {
        return r.core === "B";
      },
    },
  ];

  // Publication-type filter: data-pub-type on each entry is the venue category from _data/venues.yml,
  // else the BibTeX type (_layouts/bib.liquid). Chips show only when the page has more than one type.
  var TYPE_OPTIONS = [
    { key: "conference", label: "Conference" },
    { key: "journal", label: "Journal" },
    { key: "workshop", label: "Workshop" },
    { key: "preprint", label: "Preprint" },
    { key: "thesis", label: "Dissertation" },
  ];

  function typeOption(key) {
    for (var i = 0; i < TYPE_OPTIONS.length; i++) {
      if (TYPE_OPTIONS[i].key === key) return TYPE_OPTIONS[i];
    }
    return null;
  }

  function rankOption(key) {
    for (var i = 0; i < RANK_OPTIONS.length; i++) {
      if (RANK_OPTIONS[i].key === key) return RANK_OPTIONS[i];
    }
    return null;
  }

  function makeChip(name, label, count, kind, onClick) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pub-filter-chip";
    btn.setAttribute("data-filter-kind", kind);
    btn.setAttribute("data-filter-value", name);
    btn.setAttribute("aria-pressed", "false");
    var textSpan = document.createElement("span");
    textSpan.textContent = label;
    var countSpan = document.createElement("span");
    countSpan.className = "pub-filter-count";
    countSpan.textContent = String(count);
    btn.appendChild(textSpan);
    btn.appendChild(countSpan);
    btn.addEventListener("click", onClick);
    return btn;
  }

  function groupLabel(text) {
    var el = document.createElement("span");
    el.className = "pub-filter-group-label";
    el.textContent = text;
    return el;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var wrapper = document.getElementById("pub-filter-wrapper");
    var toggleBtn = document.getElementById("pub-filter-toggle");
    var filterBar = document.getElementById("pub-filter-bar");
    var statusEl = document.getElementById("pub-filter-status");
    var pubContainer = document.querySelector(".publications");
    if (!filterBar || !pubContainer) return;

    var items = Array.from(pubContainer.querySelectorAll("ol.bibliography > li"));
    if (!items.length) return;

    var records = items.map(function (li) {
      var row = li.querySelector("[data-tags]");
      var tags = row ? parseTags(row.getAttribute("data-tags") || "") : [];
      var core = row ? (row.getAttribute("data-core-rank") || "").trim() : "";
      var csr = row ? row.getAttribute("data-csrankings") === "1" : false;
      var type = row ? (row.getAttribute("data-pub-type") || "").trim() : "";
      return { li: li, tags: tags, core: core, csr: csr, type: type };
    });

    var tagCounts = new Map();
    records.forEach(function (rec) {
      rec.tags.forEach(function (tag) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    });

    var rankCounts = RANK_OPTIONS.map(function (opt) {
      return { opt: opt, count: records.filter(opt.test).length };
    }).filter(function (pair) {
      return pair.count > 0;
    });

    // Totals on the legend pills: how many papers on this page carry each rank (static, not affected by filters).
    document.querySelectorAll(".pub-rank-legend .pub-rank-badge[data-pub-rank]").forEach(function (pill) {
      var opt = rankOption(pill.getAttribute("data-pub-rank") || "");
      if (!opt) return;
      var total = records.filter(opt.test).length;
      if (!total) {
        pill.hidden = true;
        return;
      }
      var countSpan = document.createElement("span");
      countSpan.className = "pub-rank-count";
      countSpan.textContent = String(total);
      pill.appendChild(countSpan);
      pill.setAttribute("title", pill.getAttribute("title") + " (" + total + (total === 1 ? " paper)" : " papers)"));
    });

    var typeCounts = TYPE_OPTIONS.map(function (opt) {
      return {
        opt: opt,
        count: records.filter(function (r) {
          return r.type === opt.key;
        }).length,
      };
    }).filter(function (pair) {
      return pair.count > 0;
    });
    if (typeCounts.length < 2) typeCounts = [];

    if (!tagCounts.size && !rankCounts.length && !typeCounts.length) {
      if (wrapper) wrapper.hidden = true;
      return;
    }

    var sortedTags = Array.from(tagCounts.entries()).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    });

    var activeTag = "";
    var activeRank = "";
    var activeType = "";

    function matchParam(candidates, paramValue) {
      if (!paramValue) return "";
      var target = paramValue.trim().toLowerCase();
      var targetSlug = slugify(paramValue);
      for (var i = 0; i < candidates.length; i++) {
        var name = candidates[i][0];
        if (name.toLowerCase() === target || slugify(name) === targetSlug) {
          return name;
        }
      }
      return "";
    }

    var params = new URLSearchParams(window.location.search);
    activeTag = matchParam(sortedTags, params.get("tag"));
    var rankParam = rankOption(params.get("rank") || "");
    activeRank = rankParam ? rankParam.key : "";
    var typeParam = typeCounts.length ? typeOption(params.get("type") || "") : null;
    activeType = typeParam ? typeParam.key : "";

    function setMenuOpen(open) {
      filterBar.hidden = !open;
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        setMenuOpen(filterBar.hidden);
      });
    }

    document.addEventListener("click", function (event) {
      if (!filterBar.hidden && wrapper && !wrapper.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !filterBar.hidden) {
        setMenuOpen(false);
        if (toggleBtn) toggleBtn.focus();
      }
    });

    var chips = document.createElement("div");
    chips.className = "pub-filter-chips";

    if (sortedTags.length) chips.appendChild(groupLabel("Topic"));
    sortedTags.forEach(function (pair) {
      var name = pair[0];
      chips.appendChild(
        makeChip(name, name, pair[1], "tag", function () {
          activeTag = activeTag === name ? "" : name;
          applyFilters(true);
          setMenuOpen(false);
        })
      );
    });

    if (rankCounts.length) chips.appendChild(groupLabel("Venue ranking"));
    rankCounts.forEach(function (pair) {
      var key = pair.opt.key;
      chips.appendChild(
        makeChip(key, pair.opt.label, pair.count, "rank", function () {
          activeRank = activeRank === key ? "" : key;
          applyFilters(true);
          setMenuOpen(false);
        })
      );
    });

    if (typeCounts.length) chips.appendChild(groupLabel("Type"));
    typeCounts.forEach(function (pair) {
      var key = pair.opt.key;
      chips.appendChild(
        makeChip(key, pair.opt.label, pair.count, "type", function () {
          activeType = activeType === key ? "" : key;
          applyFilters(true);
          setMenuOpen(false);
        })
      );
    });

    filterBar.innerHTML = "";
    filterBar.appendChild(chips);

    pubContainer.querySelectorAll(".pub-tag-pill[data-pub-tag]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        var tagName = (pill.getAttribute("data-pub-tag") || "").trim();
        if (!tagName) return;
        activeTag = activeTag === tagName ? "" : tagName;
        applyFilters(true);
        setMenuOpen(false);
      });
    });

    // Rank pills on entries and in the legend (links to ?rank=<key>) filter in place on this page.
    document.querySelectorAll(".pub-rank-badge[data-pub-rank]").forEach(function (pill) {
      pill.addEventListener("click", function (event) {
        var key = pill.getAttribute("data-pub-rank") || "";
        if (!rankOption(key)) return;
        event.preventDefault();
        activeRank = activeRank === key ? "" : key;
        applyFilters(true);
        setMenuOpen(false);
      });
    });

    // Year jump bar (#pub-year-nav): one chip per year heading; years with no visible papers are dimmed.
    var yearNav = document.getElementById("pub-year-nav");
    var yearLinks = [];
    if (yearNav) {
      var navLabel = document.createElement("span");
      navLabel.className = "pub-year-nav-label";
      navLabel.textContent = "Jump to";
      yearNav.appendChild(navLabel);
      pubContainer.querySelectorAll("h2.bibliography").forEach(function (heading) {
        var match = (heading.textContent || "").match(/\d{4}/);
        var list = heading.nextElementSibling;
        if (!match || !list || list.tagName !== "OL") return;
        var year = match[0];
        if (!heading.id) heading.id = "year-" + year;
        var link = document.createElement("a");
        link.className = "pub-year-chip";
        link.href = "#" + heading.id;
        link.textContent = year;
        link.addEventListener("click", function (event) {
          event.preventDefault();
          if (link.getAttribute("aria-disabled") === "true") return;
          var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          // Leave the URL hash alone: al-folio's bibsearch.js treats it as the search query.
          heading.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        });
        yearNav.appendChild(link);
        yearLinks.push({ link: link, year: year, list: list });
      });
      yearNav.hidden = yearLinks.length < 2;
      // Stick just below the fixed navbar, whatever its height.
      var navbar = document.getElementById("navbar");
      if (navbar && navbar.classList.contains("fixed-top")) {
        document.documentElement.style.setProperty("--aria-navbar-offset", navbar.offsetHeight + "px");
      }
    }

    function syncYearNav() {
      yearLinks.forEach(function (entry) {
        var visible = Array.from(entry.list.children).filter(function (li) {
          return li.tagName === "LI" && !li.classList.contains("pub-filter-hidden") && !li.classList.contains("unloaded");
        }).length;
        entry.link.classList.toggle("is-empty", visible === 0);
        entry.link.setAttribute("aria-disabled", visible === 0 ? "true" : "false");
      });
    }

    function syncYearVisibility() {
      syncYearNav();
      var lists = pubContainer.querySelectorAll("ol.bibliography");
      lists.forEach(function (ol) {
        var listItems = Array.from(ol.children).filter(function (el) {
          return el.tagName === "LI";
        });
        var visibleInList = listItems.filter(function (li) {
          return !li.classList.contains("pub-filter-hidden") && !li.classList.contains("unloaded");
        }).length;
        var hideYear = visibleInList === 0;
        ol.classList.toggle("pub-year-hidden", hideYear);
        var prev = ol.previousElementSibling;
        if (prev && prev.tagName === "H2" && prev.classList.contains("bibliography")) {
          prev.classList.toggle("pub-year-hidden", hideYear);
        }
      });
    }

    function updateUrl() {
      if (!window.history || !window.history.replaceState) return;
      var url = new URL(window.location.href);
      if (activeTag) {
        url.searchParams.set("tag", slugify(activeTag));
      } else {
        url.searchParams.delete("tag");
      }
      if (activeRank) {
        url.searchParams.set("rank", activeRank);
      } else {
        url.searchParams.delete("rank");
      }
      if (activeType) {
        url.searchParams.set("type", activeType);
      } else {
        url.searchParams.delete("type");
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    function updateStatus(visibleCount) {
      if (!statusEl) return;
      if (!activeTag && !activeRank && !activeType) {
        statusEl.hidden = true;
        statusEl.innerHTML = "";
        return;
      }
      statusEl.hidden = false;
      statusEl.innerHTML = "";

      var summary = document.createElement("span");
      var parts = [];
      if (activeTag) parts.push(activeTag);
      if (activeRank) parts.push(rankOption(activeRank).label);
      if (activeType) parts.push(typeOption(activeType).label);
      summary.textContent = parts.join(" · ") + " (" + visibleCount + " of " + records.length + ")";

      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "pub-filter-clear";
      clearBtn.setAttribute("aria-label", "Clear filters");
      clearBtn.textContent = "Clear";
      clearBtn.addEventListener("click", function () {
        activeTag = "";
        activeRank = "";
        activeType = "";
        applyFilters(true);
        setMenuOpen(false);
      });

      statusEl.appendChild(summary);
      statusEl.appendChild(clearBtn);
    }

    function applyFilters(syncUrl) {
      var visibleCount = 0;
      records.forEach(function (rec) {
        var rankOpt = activeRank ? rankOption(activeRank) : null;
        var hidden =
          (Boolean(activeTag) && rec.tags.indexOf(activeTag) === -1) ||
          Boolean(rankOpt && !rankOpt.test(rec)) ||
          Boolean(activeType && rec.type !== activeType);
        rec.li.classList.toggle("pub-filter-hidden", hidden);
        if (!hidden && !rec.li.classList.contains("unloaded")) {
          visibleCount += 1;
        }
      });

      filterBar.querySelectorAll(".pub-filter-chip").forEach(function (chip) {
        var val = chip.getAttribute("data-filter-value");
        var kind = chip.getAttribute("data-filter-kind");
        var isActive = kind === "rank" ? activeRank === val : kind === "type" ? activeType === val : activeTag === val;
        chip.classList.toggle("is-active", isActive);
        chip.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      pubContainer.querySelectorAll(".pub-tag-pill[data-pub-tag]").forEach(function (pill) {
        var isActive = activeTag === pill.getAttribute("data-pub-tag");
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      document.querySelectorAll(".pub-rank-badge[data-pub-rank]").forEach(function (pill) {
        var isActive = activeRank === pill.getAttribute("data-pub-rank");
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-current", isActive ? "true" : "false");
      });

      syncYearVisibility();
      updateStatus(visibleCount);
      if (syncUrl) updateUrl();
    }

    var bibSearch = document.getElementById("bibsearch");
    if (bibSearch) {
      bibSearch.addEventListener("input", function () {
        window.requestAnimationFrame(function () {
          syncYearVisibility();
        });
      });
    }

    // bibsearch.js also filters from the URL hash on load and on hashchange.
    window.addEventListener("hashchange", function () {
      window.requestAnimationFrame(syncYearVisibility);
    });

    setMenuOpen(false);
    applyFilters(false);
    window.requestAnimationFrame(syncYearVisibility);
  });
})();
