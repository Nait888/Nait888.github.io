(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Theme */
  var toggle = document.querySelector(".theme-toggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var themeColors = { dark: "#05070f", light: "#f4f6fb" };

  function syncThemeUi() {
    var isLight = root.dataset.theme === "light";
    if (toggle) {
      toggle.setAttribute("aria-label", isLight ? "切换到深色主题" : "切换到浅色主题");
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", isLight ? themeColors.light : themeColors.dark);
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* 隐私模式下忽略存储失败 */
      }
      syncThemeUi();
    });
  }
  syncThemeUi();

  /* Header state + scroll progress */
  var header = document.querySelector(".site-header");
  var progressBar = document.querySelector(".scroll-progress-bar");

  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    if (progressBar) {
      var scrollable = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      progressBar.style.transform = "scaleX(" + Math.min(Math.max(ratio, 0), 1) + ")";
    }
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });

    revealEls.forEach(function (el, index) {
      el.style.transitionDelay = (index % 3) * 80 + "ms";
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Pointer spotlight on cards */
  if (finePointer) {
    document.querySelectorAll("[data-spotlight]").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  /* Subtle tilt on the hero card */
  var tiltCard = document.querySelector("[data-tilt]");
  var tiltArea = tiltCard ? tiltCard.parentElement : null;

  if (tiltCard && tiltArea && finePointer && !reduceMotion) {
    tiltArea.addEventListener("pointermove", function (event) {
      var rect = tiltArea.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform =
        "rotateY(" + (x * 8).toFixed(2) + "deg) rotateX(" + (-y * 8).toFixed(2) + "deg)";
    });

    tiltArea.addEventListener("pointerleave", function () {
      tiltCard.style.transform = "";
    });
  }

  /* Active nav item */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
