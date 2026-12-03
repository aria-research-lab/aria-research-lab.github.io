/* Research pages: old deep links, on-demand demos, and the table of contents. Guide: docs/RESEARCH-PAGES.md */
(function () {
  "use strict";

  function hashTarget() {
    if (!location.hash) return null;
    try {
      return document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch (error) {
      return null;
    }
  }

  /* Opens a demo's <details> block, which is closed by default. */
  function openDetails(root) {
    var details = root.querySelector("details.interactive-demo-wrapper");
    if (details) details.open = true;
  }

  /* Scripts that arrive with innerHTML do not run; new elements with the same code do. */
  function runScripts(root) {
    root.querySelectorAll("script").forEach(function (old) {
      var script = document.createElement("script");
      script.textContent = old.textContent;
      old.replaceWith(script);
    });
  }

  /* Loads a demo from its own page into the direction page. If anything fails, the link still leads to that page. */
  function loadDemo(preview, fromHash) {
    var link = preview.querySelector(".rs-demo-open");
    if (!link || preview.dataset.state) return Promise.resolve();
    preview.dataset.state = "loading";
    link.setAttribute("aria-busy", "true");
    return fetch(link.href)
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.text();
      })
      .then(function (html) {
        var host = new DOMParser().parseFromString(html, "text/html").querySelector("[data-demo]");
        if (!host) throw new Error("no demo on " + link.href);
        var demo = document.importNode(host, true);
        var anchor = preview.id;
        preview.removeAttribute("id");
        preview.after(demo);
        if (!demo.querySelector("#" + CSS.escape(anchor))) demo.id = anchor;
        preview.dataset.state = "open";
        link.remove();
        openDetails(demo);
        runScripts(demo);
        if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise([demo]);
        var summary = demo.querySelector("summary");
        if (summary) summary.focus({ preventScroll: true });
      })
      .catch(function () {
        delete preview.dataset.state;
        link.removeAttribute("aria-busy");
        /* After a deep link, stay here: leaving at once would trap the Back button. */
        if (!fromHash) location.href = link.href;
      });
  }

  function followHash() {
    var target = hashTarget();
    if (!target) return;
    /* /research/#old-anchor: the content now lives on a direction page. */
    if (target.matches("a[data-moved]")) {
      location.replace(target.href);
      return;
    }
    if (target.matches(".rs-demo")) {
      loadDemo(target, true).then(function () {
        target.scrollIntoView();
      });
    } else if (target.matches("details.interactive-demo-wrapper")) {
      target.open = true;
    }
  }

  /* Table of contents of a direction page: open beside the text, a closed bar that stays on top on smaller screens. */
  function setUpToc(toc) {
    var details = toc.querySelector("details");
    var label = toc.querySelector(".rs-toc-current");
    var small = window.matchMedia("(max-width: 991.98px)");
    var links = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var headings = links.map(function (link) {
      return document.getElementById(decodeURIComponent(link.hash.slice(1)));
    });
    var chosen = null;
    var pending = false;

    /* The scroll position at which each heading becomes current. Headings near the end of the page reach the top
       only just or not at all, so they share the last stretch evenly. At the start of the page the first entry is always current. */
    function positions() {
      var end = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      var starts = headings.map(function (heading, index) {
        if (!index) return 0;
        return heading.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(heading).scrollMarginTop) - 24;
      });
      var reachable = Math.max(
        1,
        starts.filter(function (start) {
          return start <= end - 150;
        }).length
      );
      var from = Math.max(0, starts[reachable - 1]);
      return starts.map(function (start, index) {
        if (index < reachable) return Math.max(start, index ? 1 : 0);
        return Math.max(1, from + ((end - from) * (index - reachable + 1)) / (starts.length - reachable));
      });
    }

    function mark() {
      pending = false;
      var current = 0;
      positions().forEach(function (position, index) {
        if (window.scrollY > 1 && position <= window.scrollY + 1) current = index;
      });
      /* A section that was just chosen stays current while it is on screen, until the visitor scrolls. */
      if (chosen !== null) {
        var box = headings[chosen].getBoundingClientRect();
        if (box.bottom > 0 && box.top < window.innerHeight) current = chosen;
      }
      links.forEach(function (link, index) {
        if (index === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      label.textContent = links[current].textContent;
    }

    function schedule() {
      if (!pending) requestAnimationFrame(mark);
      pending = true;
    }

    function choose() {
      var index = headings.indexOf(hashTarget());
      chosen = index < 0 ? null : index;
      schedule();
    }

    function release() {
      chosen = null;
    }

    function fit() {
      details.open = !small.matches;
    }

    fit();
    small.addEventListener("change", fit);
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (small.matches) details.open = false;
        /* The same link again does not change the address. */
        setTimeout(choose);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && small.matches && details.open) {
        details.open = false;
        details.querySelector("summary").focus();
      }
      if (/^(Arrow|Page|Home|End| )/.test(event.key)) release();
    });
    document.addEventListener("click", function (event) {
      if (small.matches && details.open && !toc.contains(event.target)) details.open = false;
    });
    ["wheel", "touchmove"].forEach(function (type) {
      window.addEventListener(type, release, { passive: true });
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    window.addEventListener("hashchange", choose);
    choose();
  }

  /* Slim direction links on the overview: shown once the map has scrolled away, with the current direction marked. */
  function setUpTabs(tabs) {
    var map = document.querySelector(".rs-map");
    var header = document.querySelector("#navbar");
    var links = Array.prototype.slice.call(tabs.querySelectorAll("a"));
    var sections = links.map(function (link) {
      return document.getElementById(decodeURIComponent(link.hash.slice(1)));
    });
    var last = sections[sections.length - 1];
    var pending = false;
    function update() {
      pending = false;
      var top = header ? header.getBoundingClientRect().bottom : 0;
      tabs.style.setProperty("--rs-nav-height", top + "px");
      tabs.hidden = map.getBoundingClientRect().bottom > top || last.getBoundingClientRect().bottom < top + 60;
      var current = sections
        .filter(function (section) {
          return section.getBoundingClientRect().top < top + 120;
        })
        .pop();
      links.forEach(function (link, index) {
        if (current && sections[index] === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    ["scroll", "resize"].forEach(function (type) {
      window.addEventListener(
        type,
        function () {
          if (!pending) requestAnimationFrame(update);
          pending = true;
        },
        { passive: true }
      );
    });
    update();
  }

  /* The site navigation wraps to two lines on medium screens. Linked headings must stay below it (research.css). */
  function measureNavigation() {
    var header = document.querySelector("#navbar");
    if (header) document.documentElement.style.setProperty("--rs-nav-height", header.offsetHeight + "px");
  }

  function figureFailed(image) {
    image.closest(".rs-figure").classList.add("rs-figure-failed");
    image.removeAttribute("width");
    image.removeAttribute("height");
  }

  measureNavigation();
  window.addEventListener("resize", measureNavigation);
  document.querySelectorAll("a.rs-demo-open").forEach(function (link) {
    link.setAttribute("role", "button");
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
      event.preventDefault();
      loadDemo(link.closest(".rs-demo"));
    });
    link.addEventListener("keydown", function (event) {
      if (event.key === " ") {
        event.preventDefault();
        link.click();
      }
    });
  });
  document.querySelectorAll(".rs-demo-page [data-demo]").forEach(openDetails);
  document.querySelectorAll(".rs-toc").forEach(setUpToc);
  document.querySelectorAll(".rs-tabs").forEach(setUpTabs);
  document.querySelectorAll(".rs-figure img").forEach(function (image) {
    if (image.complete && image.getAttribute("src") && !image.naturalWidth && image.loading !== "lazy") figureFailed(image);
    image.addEventListener("error", function () {
      figureFailed(image);
    });
  });

  followHash();
  window.addEventListener("hashchange", followHash);
})();
