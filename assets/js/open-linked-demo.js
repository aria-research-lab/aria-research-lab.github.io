/* Opens the collapsed demo that a link such as /research/#l2c-details-wrapper points to. */
(function () {
  "use strict";

  function openTarget() {
    var target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || !target.matches("details")) return;
    target.open = true;
    target.scrollIntoView();
  }

  openTarget();
  window.addEventListener("hashchange", openTarget);
})();
