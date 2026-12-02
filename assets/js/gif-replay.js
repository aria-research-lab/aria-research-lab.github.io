(function () {
  "use strict";

  function replayGif(img) {
    if (!img) return;
    var baseSrc = img.dataset.baseSrc || (img.getAttribute("src") || "").split("?")[0];
    if (!baseSrc) return;
    img.dataset.baseSrc = baseSrc;
    img.setAttribute("src", baseSrc + "?t=" + Date.now());
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("figure").forEach(function (fig) {
      var img = fig.querySelector("img.gif-replayable");
      var btn = fig.querySelector("button.gif-replay-badge");
      if (!img) return;

      img.addEventListener("click", function () {
        replayGif(img);
      });

      if (btn) {
        btn.addEventListener("click", function (event) {
          event.preventDefault();
          btn.classList.add("gif-replay-active");
          replayGif(img);
          setTimeout(function () {
            btn.classList.remove("gif-replay-active");
          }, 300);
        });
      }
    });
  });
})();
