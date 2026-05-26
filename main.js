(function () {
  const { mint } = WOJCUP_CONFIG;
  const hasMint = mint && !mint.includes("PASTE_YOUR");

  const pumpswapBuy = hasMint
    ? `https://swap.pump.fun/?output=${mint}`
    : "https://swap.pump.fun/";
  const dexChart = hasMint
    ? `https://dexscreener.com/solana/${mint}`
    : "https://dexscreener.com/solana";
  const dexEmbed = hasMint
    ? `https://dexscreener.com/solana/${mint}?embed=1&theme=dark&trades=0&info=0`
    : "";

  document.querySelectorAll('[data-link="buy"]').forEach((el) => {
    el.href = pumpswapBuy;
    if (!hasMint) el.setAttribute("title", "Set your mint in config.js");
  });

  document.querySelectorAll('[data-link="chart"]').forEach((el) => {
    el.href = dexChart;
  });

  const embed = document.getElementById("dex-embed");
  if (embed && dexEmbed) embed.src = dexEmbed;

  const display = document.getElementById("contract-display");
  if (display) display.textContent = hasMint ? mint : "Set mint in config.js";

  const copyBtn = document.getElementById("copy-contract");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!hasMint) return;
      try {
        await navigator.clipboard.writeText(mint);
        copyBtn.textContent = "COPIED!";
        setTimeout(() => {
          copyBtn.textContent = "COPY";
        }, 2000);
      } catch {
        copyBtn.textContent = "FAIL";
      }
    });
  }

  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion) {
    const revealSelectors = [
      ".comic-section-head",
      ".comic-strip",
      ".comic-strip-vertical",
      ".speech-bubble--quote",
      ".chart-frame",
      ".joinus-grid > *",
      ".hero-copy > *",
      ".hero-visual",
      ".gallery-grid",
      ".gallery-item",
    ];

    document.querySelectorAll(revealSelectors.join(",")).forEach((el) => {
      el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }
})();
