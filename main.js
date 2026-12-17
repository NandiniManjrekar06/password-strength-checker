document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const form = document.getElementById("strength-form");
  const passwordInput = document.getElementById("password-input");
  const visibilityBtn = document.getElementById("toggle-visibility");
  const resultBox = document.getElementById("result-box");
  const ratingBanner = document.getElementById("rating-banner");
  const ratingText = document.getElementById("rating-text");

  const ruleLength = document.getElementById("rule-length");
  const charCount = document.getElementById("char-count");
  const ruleCase = document.getElementById("rule-case");
  const ruleDigit = document.getElementById("rule-digit");
  const ruleSpecial = document.getElementById("rule-special");

  const THEME_KEY = "psc_theme";

  function applyTheme(theme) {
    if (theme === "dark") {
      htmlEl.classList.add("dark");
      themeToggleBtn.textContent = "Light Mode";
    } else {
      htmlEl.classList.remove("dark");
      themeToggleBtn.textContent = "Dark Mode";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = htmlEl.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });

  visibilityBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    visibilityBtn.textContent = isPassword ? "Hide" : "Show";
  });

  function setRuleStyle(el, passed) {
    el.classList.remove("text-emerald-600", "dark:text-emerald-400", "text-rose-600", "dark:text-rose-400", "text-slate-500");
    if (passed) {
      el.classList.add("text-emerald-600", "dark:text-emerald-400");
    } else {
      el.classList.add("text-rose-600", "dark:text-rose-400");
    }
  }

  function applyRatingColor(color, rating) {
    ratingBanner.className = "rounded-xl border px-4 py-3 text-sm font-semibold";
    if (color === "green") {
      ratingBanner.classList.add(
        "bg-emerald-50",
        "border-emerald-300",
        "text-emerald-700",
        "dark:bg-emerald-950/50",
        "dark:border-emerald-800",
        "dark:text-emerald-300"
      );
      ratingText.textContent = `${rating} (Green)`;
    } else if (color === "amber") {
      ratingBanner.classList.add(
        "bg-amber-50",
        "border-amber-300",
        "text-amber-800",
        "dark:bg-amber-950/50",
        "dark:border-amber-800",
        "dark:text-amber-300"
      );
      ratingText.textContent = `${rating} (Amber)`;
    } else {
      ratingBanner.classList.add(
        "bg-rose-50",
        "border-rose-300",
        "text-rose-700",
        "dark:bg-rose-950/50",
        "dark:border-rose-800",
        "dark:text-rose-300"
      );
      ratingText.textContent = `${rating} (Red)`;
    }
  }

  async function evaluatePassword() {
    const password = passwordInput.value;

    const response = await fetch("/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ password })
    });

    if (!response.ok) {
      return;
    }

    const data = await response.json();
    resultBox.classList.remove("hidden");
    applyRatingColor(data.color, data.rating);

    const checks = data.checks || {};
    charCount.textContent = checks.length ?? password.length;
    setRuleStyle(ruleLength, Boolean(checks.min_length));
    setRuleStyle(ruleCase, Boolean(checks.mixed_case));
    setRuleStyle(ruleDigit, Boolean(checks.digit));
    setRuleStyle(ruleSpecial, Boolean(checks.special));
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    await evaluatePassword();
  });
});