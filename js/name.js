/* Persian-name preview, keyboard, and high-resolution PNG export. */
(() => {
  const app = document.getElementById("name-app");
  const fonts = ["Noto Nastaliq Urdu", "Aref Ruqaa", "Reem Kufi", "Lalezar", "Amiri"];
  const letters = "آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئ".split("");
  const persianLetters = /[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]/;
  const textColors = ["#143b3c", "#092d2d", "#805711", "#3a8986", "#174f66"];
  const backgroundColors = ["#f7f5ef", "#efc477", "#123d3b", "#174f66", "#fffefa"];
  const copy = {
    fa: {
      home: "خانه", title: "نامت به فارسی", intro: "نامت را بنویس و آن را در چند سبک خوش‌نویسی ببین.",
      help: "نام فارسی را وارد کن یا از صفحه‌کلید زیر کمک بگیر. پیش‌نمایش با بارگذاری فونت به‌روز می‌شود.",
      placeholder: "نامت را اینجا بنویس", input: "نام فارسی", keyboard: "صفحه‌کلید فارسی", backspace: "پاک‌کردن نویسه قبل", space: "فاصله", clear: "پاک‌کردن همه",
      font: "سبک نوشتار", textColor: "رنگ نوشته", background: "رنگ پس‌زمینه", size: "اندازه نوشته", border: "افزودن حاشیه هندسی",
      preview: "پیش‌نمایش", emptyCanvas: "نامت را بنویس تا پیش‌نمایش ساخته شود.", fontCaption: "فونت انتخاب‌شده",
      invalid: "لطفاً دست‌کم یک حرف فارسی وارد کن.", empty: "برای ساخت پیش‌نمایش، نامت را وارد کن.",
      updated: "پیش‌نمایش به‌روز شد.", download: "دریافت تصویر PNG", downloadReady: "تصویر PNG آماده شد؛ دریافت باید آغاز شود.", downloadError: "ساخت تصویر ممکن نشد؛ دوباره تلاش کن.",
      palette: ["سبز فیروزه‌ای", "سبز تیره", "طلایی زعفرانی", "فیروزه‌ای روشن", "لاجوردی"],
      backgrounds: ["عاجی", "زعفرانی", "سبز تیره", "لاجوردی", "سفید مایل به عاجی"]
    },
    en: {
      home: "Home", title: "Write Your Name in Persian", intro: "Enter your name and preview it in calligraphic styles.",
      help: "Type a Persian name or use the on-screen keyboard. The preview updates after the selected font loads.",
      placeholder: "Write your name here", input: "Persian name", keyboard: "Persian on-screen keyboard", backspace: "Delete previous character", space: "Space", clear: "Clear all",
      font: "Calligraphic style", textColor: "Text color", background: "Background color", size: "Text size", border: "Add geometric border",
      preview: "Preview", emptyCanvas: "Enter your name to create a preview.", fontCaption: "Selected font",
      invalid: "Please include at least one Persian letter.", empty: "Enter a name to create a preview.",
      updated: "Preview updated.", download: "Download PNG", downloadReady: "PNG ready; your download should begin.", downloadError: "Could not create the image. Please try again.",
      palette: ["Teal", "Deep green", "Saffron gold", "Turquoise", "Lapis blue"],
      backgrounds: ["Ivory", "Saffron", "Deep green", "Lapis blue", "Soft white"]
    }
  };
  const state = {
    language: document.body.lang === "en" ? "en" : "fa",
    name: "",
    font: fonts[0],
    textColor: textColors[0],
    background: backgroundColors[0],
    size: 66,
    border: true
  };
  let drawVersion = 0;
  let controlsBound = false;

  function render() {
    const text = copy[state.language];
    app.innerHTML = `
      <section class="page-hero name-hero">
        <div class="page-hero-inner">
          <nav class="breadcrumbs" aria-label="${state.language === "fa" ? "مسیر صفحه" : "Breadcrumb"}">
            <a href="../index.html">${text.home}</a><span aria-hidden="true">/</span><span aria-current="page">${text.title}</span>
          </nav>
          <h1>${text.title}</h1>
          <p>${text.intro}</p>
        </div>
      </section>
      <section class="name-main" aria-labelledby="name-heading">
        <div class="name-intro">
          <h2 id="name-heading">${text.intro}</h2>
          <p>${text.help}</p>
          <p class="name-sample-note" role="note">${state.language === "fa" ? "نمونه تصویری است؛ شکل نهایی به فونت و شیوه نوشتن نام بستگی دارد." : "This is a visual preview; the result depends on the chosen font and spelling."}</p>
        </div>
        <div class="name-workbench">
          <section class="name-preview" aria-labelledby="preview-heading">
            <h3 id="preview-heading">${text.preview}</h3>
            <div class="name-canvas-wrap">
              <canvas class="name-canvas" id="name-canvas" width="1600" height="900" role="img" aria-label="${text.emptyCanvas}"></canvas>
            </div>
            <p class="name-preview-caption" id="name-preview-caption">${text.emptyCanvas}</p>
            <p class="name-status" id="name-status" role="status" aria-live="polite"></p>
            <button class="name-download" id="name-download" type="button" disabled>${text.download}</button>
            <p class="name-preview-note">${text.fontCaption}: <span id="font-caption">${state.font}</span></p>
          </section>
          <section class="name-controls" aria-label="${text.input}">
            <div class="name-field">
              <label for="name-input">${text.input}</label>
              <input class="name-input" id="name-input" type="text" maxlength="20" autocomplete="off" spellcheck="false" dir="rtl" aria-describedby="name-error" placeholder="${text.placeholder}">
            </div>
            <p class="name-error" id="name-error" role="alert"></p>
            <div class="name-field">
              <span class="name-field-label">${text.keyboard}</span>
              <div class="persian-keyboard" id="persian-keyboard" role="group" aria-label="${text.keyboard}">
                ${letters.map((letter) => `<button type="button" data-key="${letter}" aria-label="${letter}">${letter}</button>`).join("")}
                <button class="key-wide" type="button" data-key="space">${text.space}</button>
                <button class="key-wide" type="button" data-key="backspace" aria-label="${text.backspace}">⌫</button>
                <button class="key-wide" type="button" data-key="clear">${text.clear}</button>
              </div>
            </div>
            <div class="name-options">
              <div class="name-field">
                <label for="name-font">${text.font}</label>
                <select id="name-font">${fonts.map((font) => `<option value="${font}"${font === state.font ? " selected" : ""}>${font}</option>`).join("")}</select>
              </div>
              <div class="name-field">
                <label for="name-size">${text.size} <output id="name-size-value">${state.size}</output></label>
                <input id="name-size" type="range" min="34" max="90" value="${state.size}">
              </div>
              <div class="name-field">
                <label for="name-text-color">${text.textColor}</label>
                <select id="name-text-color">${textColors.map((color, index) => `<option value="${color}"${color === state.textColor ? " selected" : ""}>${text.palette[index]}</option>`).join("")}</select>
              </div>
              <div class="name-field">
                <label for="name-background">${text.background}</label>
                <select id="name-background">${backgroundColors.map((color, index) => `<option value="${color}"${color === state.background ? " selected" : ""}>${text.backgrounds[index]}</option>`).join("")}</select>
              </div>
            </div>
            <label class="name-border-option"><input id="name-border" type="checkbox"${state.border ? " checked" : ""}>${text.border}</label>
          </section>
        </div>
      </section>`;
    app.querySelector("#name-input").value = state.name;
    bindControls();
    drawPreview();
  }

  function drawCard(canvas, scale, name) {
    const width = 800;
    const height = 450;
    canvas.width = width * scale;
    canvas.height = height * scale;
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.scale(scale, scale);
    context.fillStyle = state.background;
    context.fillRect(0, 0, width, height);
    if (state.border) {
      context.strokeStyle = state.textColor;
      context.globalAlpha = .68;
      context.lineWidth = 1.5;
      context.strokeRect(22, 22, width - 44, height - 44);
      context.strokeRect(32, 32, width - 64, height - 64);
      for (let x = 56; x <= width - 56; x += 34) {
        context.beginPath();
        context.moveTo(x, 32);
        context.lineTo(x + 8, 40);
        context.lineTo(x, 48);
        context.lineTo(x - 8, 40);
        context.closePath();
        context.stroke();
        context.beginPath();
        context.moveTo(x, height - 32);
        context.lineTo(x + 8, height - 40);
        context.lineTo(x, height - 48);
        context.lineTo(x - 8, height - 40);
        context.closePath();
        context.stroke();
      }
      context.globalAlpha = 1;
    }
    if (name) {
      context.fillStyle = state.textColor;
      context.direction = "rtl";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `${state.size}px "${state.font}", serif`;
      context.fillText(name, width / 2, height / 2, width - 160);
    } else {
      context.fillStyle = state.textColor;
      context.globalAlpha = .55;
      context.direction = "rtl";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `400 22px Vazirmatn, sans-serif`;
      context.fillText(copy[state.language].emptyCanvas, width / 2, height / 2, width - 100);
      context.globalAlpha = 1;
    }
    return context;
  }

  async function drawPreview() {
    const version = ++drawVersion;
    const input = app.querySelector("#name-input");
    const name = input.value.trim();
    const canvas = app.querySelector("#name-canvas");
    const error = app.querySelector("#name-error");
    const status = app.querySelector("#name-status");
    const download = app.querySelector("#name-download");
    input.setAttribute("aria-invalid", "false");

    if (!name) {
      drawCard(canvas, 2, "");
      error.textContent = "";
      status.textContent = copy[state.language].empty;
      app.querySelector("#name-preview-caption").textContent = copy[state.language].emptyCanvas;
      canvas.setAttribute("aria-label", copy[state.language].emptyCanvas);
      download.disabled = true;
      return;
    }
    if (!persianLetters.test(name)) {
      drawCard(canvas, 2, "");
      input.setAttribute("aria-invalid", "true");
      error.textContent = copy[state.language].invalid;
      status.textContent = "";
      app.querySelector("#name-preview-caption").textContent = copy[state.language].emptyCanvas;
      canvas.setAttribute("aria-label", copy[state.language].emptyCanvas);
      download.disabled = true;
      return;
    }

    error.textContent = "";
    status.textContent = copy[state.language].updated;
    download.disabled = true;
    await document.fonts.load(`${state.size}px "${state.font}"`, name);
    await document.fonts.ready;
    if (version !== drawVersion) return;
    drawCard(canvas, 2, name);
    app.querySelector("#name-preview-caption").textContent = name;
    app.querySelector("#font-caption").textContent = state.font;
    canvas.setAttribute("aria-label", `${copy[state.language].preview}: ${name}, ${state.font}`);
    download.disabled = false;
  }

  function insertText(value) {
    const input = app.querySelector("#name-input");
    const start = input.selectionStart === null ? input.value.length : input.selectionStart;
    const end = input.selectionEnd === null ? start : input.selectionEnd;
    const current = input.value;
    if (value === "clear") {
      input.value = "";
      input.focus();
    } else if (value === "backspace") {
      const deleteStart = start === end && start > 0 ? start - 1 : start;
      input.setRangeText("", deleteStart, end, "end");
    } else {
      const insertion = value === "space" ? " " : value;
      const available = 20 - (current.length - (end - start));
      input.setRangeText(insertion.slice(0, Math.max(0, available)), start, end, "end");
    }
    state.name = input.value;
    input.focus();
    drawPreview();
  }

  function downloadImage() {
    const input = app.querySelector("#name-input");
    const name = input.value.trim();
    if (!persianLetters.test(name)) return;
    const canvas = document.createElement("canvas");
    drawCard(canvas, 4, name);
    canvas.toBlob((blob) => {
      if (!blob) {
        app.querySelector("#name-status").textContent = copy[state.language].downloadError;
        return;
      }
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = "pars-persian-name.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      app.querySelector("#name-status").textContent = copy[state.language].downloadReady;
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }

  function bindControls() {
    if (controlsBound) return;
    controlsBound = true;
    app.addEventListener("input", (event) => {
      const target = event.target;
      if (target.id === "name-input") state.name = target.value;
      if (target.id === "name-size") {
        state.size = Number(target.value);
        app.querySelector("#name-size-value").value = String(state.size);
      }
      if (target.id === "name-input" || target.id === "name-size") drawPreview();
    });
    app.addEventListener("change", (event) => {
      const target = event.target;
      if (target.id === "name-font") state.font = target.value;
      if (target.id === "name-text-color") state.textColor = target.value;
      if (target.id === "name-background") state.background = target.value;
      if (target.id === "name-border") state.border = target.checked;
      if (target.id !== "name-input" && target.id !== "name-size") drawPreview();
    });
    app.addEventListener("click", (event) => {
      const key = event.target.closest("[data-key]");
      if (key) {
        insertText(key.dataset.key);
      } else if (event.target.closest("#name-download")) {
        downloadImage();
      }
    });
    window.addEventListener("pars:languagechange", (event) => {
      state.language = event.detail.language === "en" ? "en" : "fa";
      render();
    });
  }

  render();
})();
