(function () {
  "use strict";

  var root = document.documentElement;

  /* Theme */
  var toggle = document.querySelector(".theme-toggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var themeColors = { light: "#fdfcf9", dark: "#12110e" };

  function syncTheme() {
    var isDark = root.dataset.theme === "dark";
    if (toggle) {
      toggle.setAttribute("aria-label", isDark ? "切换到浅色主题" : "切换到深色主题");
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? themeColors.dark : themeColors.light);
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme-blog", next);
      } catch (error) {
        /* 隐私模式下忽略存储失败 */
      }
      syncTheme();
    });
  }
  syncTheme();

  /* Reading progress */
  var progressBar = document.querySelector(".progress-bar");
  var postBody = document.querySelector(".post-body");

  if (progressBar && postBody) {
    var updateProgress = function () {
      var rect = postBody.getBoundingClientRect();
      var total = rect.height - window.innerHeight * 0.4;
      var passed = -rect.top + window.innerHeight * 0.4;
      var ratio = total > 0 ? passed / total : 0;
      progressBar.style.transform = "scaleX(" + Math.min(Math.max(ratio, 0), 1) + ")";
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  /* Copy buttons for code blocks */
  var clipboard = navigator.clipboard;

  if (clipboard && clipboard.writeText) {
    document.querySelectorAll(".post-body pre").forEach(function (pre) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-btn";
      button.textContent = "复制";

      button.addEventListener("click", function () {
        var code = pre.querySelector("code");
        var text = code ? code.textContent : pre.textContent;
        clipboard.writeText(text).then(function () {
          button.textContent = "已复制";
          window.setTimeout(function () {
            button.textContent = "复制";
          }, 1600);
        });
      });

      pre.appendChild(button);
    });
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
