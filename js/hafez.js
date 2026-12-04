/* Interactive, placeholder-only Fal-e Hafez ritual. */
(() => {
  const app = document.getElementById("hafez-app");
  const entries = window.parsHafezEntries || [];
  const copy = {
    fa: {
      home: "خانه", title: "فال حافظ", intro: "لحظه‌ای درنگ کن و با شعر حافظ همراه شو.",
      instruction: "نیتت را در دل نگه دار، سپس کتاب را باز کن.", book: "دیوان حافظ", bookHint: "برای گشودن لمس کن یا کلید بزن",
      open: "گرفتن فال", another: "فال دیگر", save: "ذخیره به‌صورت تصویر", copy: "کپی متن",
      audio: "پخش صدا", pause: "توقف صدا", explanation: "برداشت ساده", source: "غزل / منبع",
      caution: "فال حافظ یک رسم فرهنگی و سرگرمی است، نه پیش‌بینی آینده.",
      placeholders: "این نسخه فقط پنج جای‌نگهدار دارد. بیت و ارجاع معتبر را از گنجور جایگزین کن.",
      empty: "برای دیدن یک فال، کتاب را باز کن.", copied: "متن کپی شد.", copyFailed: "کپی متن انجام نشد؛ اجازه دسترسی به کلیپ‌بورد را بررسی کن.",
      saved: "تصویر فال ذخیره شد.", imageFailed: "ساخت تصویر ممکن نشد؛ دوباره تلاش کن.", audioError: "پخش صدا ممکن نشد؛ فایل صوتی را بررسی کن."
    },
    en: {
      home: "Home", title: "Fal-e Hafez", intro: "Take a quiet moment with the poetry of Hafez.",
      instruction: "Make a silent wish, then open the book.", book: "Divan of Hafez", bookHint: "Press Enter, Space, or tap to open",
      open: "Draw a fal", another: "Another fal", save: "Save as image", copy: "Copy text",
      audio: "Play audio", pause: "Pause audio", explanation: "Plain-language explanation", source: "Ghazal / source",
      caution: "Fal-e Hafez is a cultural tradition and entertainment, not a prediction.",
      placeholders: "This build contains five placeholders only. Replace each with a verified couplet and reference from Ganjoor.",
      empty: "Open the book to reveal a fal.", copied: "Text copied.", copyFailed: "Could not copy. Check clipboard permission.",
      saved: "Fal image saved.", imageFailed: "Could not create the image. Please try again.", audioError: "Audio could not play. Check the audio file."
    }
  };
  let language = document.body.lang === "en" ? "en" : "fa";
  let selectedEntry = null;
  let previousId = null;
  let controlsBound = false;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function render() {
    const text = copy[language];
    app.innerHTML = `
      <section class="page-hero hafez-hero">
        <div class="page-hero-inner">
          <nav class="breadcrumbs" aria-label="${language === "fa" ? "مسیر صفحه" : "Breadcrumb"}">
            <a href="../index.html">${text.home}</a><span aria-hidden="true">/</span><span aria-current="page">${text.title}</span>
          </nav>
          <h1>${text.title}</h1>
          <p>${text.intro}</p>
        </div>
      </section>
      <section class="hafez-main" aria-labelledby="hafez-heading">
        <div class="hafez-intro">
          <h2 id="hafez-heading">${text.instruction}</h2>
          <p class="hafez-note" role="note">${text.caution}</p>
          <p class="hafez-note">${text.placeholders}</p>
        </div>
        <div class="hafez-ritual">
          <p class="hafez-instruction">${text.empty}</p>
          <button class="hafez-book" id="hafez-book" type="button" aria-label="${text.open}">
            <strong>${text.book}</strong><span>${text.bookHint}</span>
          </button>
          <section class="hafez-result" id="hafez-result" aria-live="polite" aria-labelledby="fal-couplet" hidden></section>
          <button class="hafez-audio-toggle" id="hafez-audio-toggle" type="button" hidden>${text.audio}</button>
          <audio class="hafez-audio" id="hafez-audio" controls preload="none" hidden></audio>
          <div class="hafez-actions" id="hafez-actions" hidden>
            <button type="button" data-action="another">${text.another}</button>
            <button type="button" class="button-secondary" data-action="save">${text.save}</button>
            <button type="button" class="button-secondary" data-action="copy">${text.copy}</button>
          </div>
          <p class="hafez-status" id="hafez-status" role="status" aria-live="polite"></p>
        </div>
      </section>`;
    renderEntry();
    bindControls();
  }

  function renderEntry() {
    const text = copy[language];
    const result = app.querySelector("#hafez-result");
    const actions = app.querySelector("#hafez-actions");
    const audio = app.querySelector("#hafez-audio");
    const audioToggle = app.querySelector("#hafez-audio-toggle");
    if (!selectedEntry) {
      result.hidden = true;
      actions.hidden = true;
      audio.hidden = true;
      audioToggle.hidden = true;
      return;
    }
    result.hidden = false;
    result.dataset.entryId = selectedEntry.id;
    actions.hidden = false;
    result.innerHTML = `
      <p class="hafez-couplet" id="fal-couplet" lang="fa" dir="rtl">${escapeHtml(selectedEntry.text)}</p>
      <p class="hafez-reference">${text.source}: ${escapeHtml(selectedEntry.reference)}</p>
      <h3>${text.explanation}</h3>
      <p class="hafez-explanation">${escapeHtml(selectedEntry.explanation[language])}</p>`;
    const hasAudio = Boolean(selectedEntry.audio);
    audio.hidden = !hasAudio;
    audioToggle.hidden = !hasAudio;
    if (hasAudio) {
      audio.src = `../${selectedEntry.audio}`;
      audioToggle.textContent = text.audio;
      audioToggle.setAttribute("aria-label", text.audio);
    } else {
      audio.removeAttribute("src");
      audio.load();
    }
  }

  function setStatus(message) {
    const status = app.querySelector("#hafez-status");
    if (status) status.textContent = message;
  }

  function chooseEntry() {
    if (entries.length === 0) return null;
    const choices = entries.filter((entry) => entry.id !== previousId);
    const pool = choices.length ? choices : entries;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    previousId = entry.id;
    return entry;
  }

  async function revealEntry() {
    const book = app.querySelector("#hafez-book");
    if (book.disabled) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    book.disabled = true;
    if (!reduceMotion) {
      book.classList.add("is-opening");
      await new Promise((resolve) => window.setTimeout(resolve, 520));
    }
    selectedEntry = chooseEntry();
    renderEntry();
    setStatus("");
    book.classList.remove("is-opening");
    book.disabled = false;
  }

  function wrapCanvasText(context, value, maxWidth) {
    const words = value.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (line && context.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  async function saveImage() {
    if (!selectedEntry) return;
    await document.fonts.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 1800;
    canvas.height = 1100;
    const context = canvas.getContext("2d");
    if (!context) {
      setStatus(copy[language].imageFailed);
      return;
    }
    context.fillStyle = "#f7f5ef";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#d7a64c";
    context.lineWidth = 5;
    context.strokeRect(70, 70, canvas.width - 140, canvas.height - 140);
    context.lineWidth = 2;
    context.strokeRect(88, 88, canvas.width - 176, canvas.height - 176);
    context.fillStyle = "#143b3c";
    context.font = "700 50px Vazirmatn, sans-serif";
    context.textAlign = "center";
    context.direction = "rtl";
    context.fillText(copy[language].title, canvas.width / 2, 220);
    context.font = "500 56px Vazirmatn, sans-serif";
    const lines = wrapCanvasText(context, selectedEntry.text, 1320);
    const startY = canvas.height / 2 - ((lines.length - 1) * 86) / 2;
    lines.forEach((line, index) => context.fillText(line, canvas.width / 2, startY + index * 86, 1320));
    context.fillStyle = "#805711";
    context.font = "400 30px Vazirmatn, sans-serif";
    context.fillText(selectedEntry.reference, canvas.width / 2, canvas.height - 190);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) {
      setStatus(copy[language].imageFailed);
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pars-hafez-${selectedEntry.id}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(copy[language].saved);
  }

  async function copyEntry() {
    if (!selectedEntry) return;
    const value = `${selectedEntry.text}\n${selectedEntry.reference}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Clipboard copy command was rejected.");
      }
      setStatus(copy[language].copied);
    } catch (error) {
      setStatus(copy[language].copyFailed);
    }
  }

  function bindControls() {
    if (controlsBound) return;
    controlsBound = true;
    app.addEventListener("click", async (event) => {
      const target = event.target.closest("[data-action]");
      if (event.target.closest("#hafez-book") || (target && target.dataset.action === "another")) {
        await revealEntry();
      } else if (target && target.dataset.action === "save") {
        await saveImage();
      } else if (target && target.dataset.action === "copy") {
        await copyEntry();
      } else if (event.target.closest("#hafez-audio-toggle")) {
        const audio = app.querySelector("#hafez-audio");
        if (audio.paused) {
          audio.play().catch(() => setStatus(copy[language].audioError));
        } else {
          audio.pause();
        }
      }
    });
    app.addEventListener("play", (event) => {
      if (event.target.id === "hafez-audio") app.querySelector("#hafez-audio-toggle").textContent = copy[language].pause;
    }, true);
    app.addEventListener("pause", (event) => {
      if (event.target.id === "hafez-audio") app.querySelector("#hafez-audio-toggle").textContent = copy[language].audio;
    }, true);
    window.addEventListener("pars:languagechange", (event) => {
      language = event.detail.language === "en" ? "en" : "fa";
      render();
    });
  }

  render();
})();
