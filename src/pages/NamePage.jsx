/**
 * Persian name lettering studio: SVG letterforms, size and border controls, and PNG export.
 */
import React, { useEffect, useRef, useState } from "react";
import "../../css/name.css";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

const fonts = ["Noto Nastaliq Urdu", "Aref Ruqaa", "Reem Kufi", "Lalezar", "Amiri"];
const letters = "آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهیئ".split("");
const persianLetters = /[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]/;
const latinLetters = /[a-z]/i;
const nameSpellings = {
  "ozzy osbourne": "اوزی آزبورن",
  ozzy: "اوزی",
  osbourne: "آزبورن",
  sean: "شان",
  shawn: "شان",
  john: "جان",
  michael: "مایکل",
  matthew: "متیو",
  catherine: "کاترین"
};
const transliterationPairs = [
  ["sch", "ش"], ["tch", "چ"], ["sh", "ش"], ["ch", "چ"], ["zh", "ژ"],
  ["kh", "خ"], ["gh", "غ"], ["ph", "ف"], ["th", "ث"], ["ck", "ک"],
  ["qu", "کو"], ["oo", "و"], ["ou", "او"], ["ow", "او"], ["ee", "ی"],
  ["ea", "ی"], ["ai", "ای"], ["ay", "ی"], ["ie", "ی"], ["oi", "اوی"]
];
const transliterationLetters = {
  a: "ا", b: "ب", c: "ک", d: "د", e: "ی", f: "ف", g: "گ", h: "ه",
  i: "ی", j: "ج", k: "ک", l: "ل", m: "م", n: "ن", o: "و", p: "پ",
  q: "ک", r: "ر", s: "س", t: "ت", u: "و", v: "و", w: "و", x: "کس",
  y: "ی", z: "ز"
};
const textColors = ["#143b3c", "#092d2d", "#805711", "#3a8986", "#174f66"];
const backgroundColors = ["#f7f5ef", "#efc477", "#123d3b", "#174f66", "#fffefa"];

const copy = {
  fa: {
    title: "نامت به فارسی", intro: "نامت را بنویس و آن را در چند سبک خوش‌نویسی ببین.",
    help: "نام را به فارسی یا انگلیسی بنویس. تبدیل انگلیسی به فارسی تقریبی است؛ می‌توانی نویسه‌های خروجی را با صفحه‌کلید زیر اصلاح کنی.",
    field: "نام فارسی یا انگلیسی", placeholder: "نامت را اینجا بنویس", keyboard: "صفحه‌کلید فارسی برای اصلاح نام",
    backspace: "پاک‌کردن نویسهٔ پیشین", space: "فاصله", clear: "پاک‌کردن همه",
    font: "سبک نوشتار", textColor: "رنگ نوشته", background: "رنگ پس‌زمینه", size: "اندازه نوشته",
    border: "افزودن حاشیه هندسی", preview: "پیش‌نمایش خوش‌نویسی", download: "دریافت تصویر PNG",
    empty: "نامت را به فارسی یا انگلیسی وارد کن تا نقش خوش‌نویسی ساخته شود.",
    invalid: "لطفاً دست‌کم یک حرف فارسی یا انگلیسی وارد کن.",
    updated: "پیش‌نمایش به‌روز شد.", downloadReady: "تصویر PNG آماده شد؛ دریافت باید آغاز شود.",
    downloadError: "ساخت تصویر ممکن نشد؛ دوباره تلاش کن.", visualNote: "این بوم یک تفسیر گرافیکی است، نه نمونهٔ خطاطی حرفه‌ای.",
    palette: ["سبز فیروزه‌ای", "سبز تیره", "طلایی زعفرانی", "فیروزه‌ای روشن", "لاجوردی"],
    backgrounds: ["عاجی", "زعفرانی", "سبز تیره", "لاجوردی", "سفید مایل به عاجی"]
  },
  en: {
    title: "Write Your Name in Persian", intro: "Enter your name and preview it in calligraphic styles.",
    help: "Enter your name in Persian or English. English-to-Persian spelling is approximate; use the on-screen keyboard to refine it.",
    field: "Your name in Persian or English", placeholder: "Write your name here", keyboard: "Persian keyboard for editing the result",
    backspace: "Delete previous character", space: "Space", clear: "Clear all",
    font: "Calligraphic style", textColor: "Text color", background: "Background color", size: "Text size",
    border: "Add geometric border", preview: "Calligraphy preview", download: "Download PNG",
    empty: "Enter your name in Persian or English to create a lettering design.",
    invalid: "Please include at least one Persian or English letter.",
    updated: "Preview updated.", downloadReady: "PNG is ready; your download should begin.",
    downloadError: "Could not create the image. Please try again.", visualNote: "This is a graphic interpretation, not professional calligraphy.",
    palette: ["Teal", "Deep green", "Saffron gold", "Turquoise", "Lapis blue"],
    backgrounds: ["Ivory", "Saffron", "Deep green", "Lapis blue", "Soft white"]
  }
};

function starPath(context, cx, cy, outer, inner, points) {
  context.beginPath();
  for (let index = 0; index < points * 2; index += 1) {
    const radius = index % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (index * Math.PI) / points;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
}

// Best-effort Latin → Persian spelling for names that are not in the curated
// table. It is a transparent approximation shown to the visitor as a preview,
// not a claim of a person's official Persian spelling.
function transliterateToPersian(value) {
  function transliterateWord(word) {
    const lower = word.toLowerCase();
    if (nameSpellings[lower]) return nameSpellings[lower];

    const letters = lower
      .replace(/([a-z])\1+/g, "$1")
      .replace(/(?<![iey])e$/, "");
    let result = "";
    let index = 0;
    if (/^[aeiou]/.test(letters)) {
      result = letters[0] === "i" ? "ای" : letters[0] === "o" || letters[0] === "u" ? "او" : "ا";
      index = 1;
    }

    while (index < letters.length) {
      const pair = transliterationPairs.find(([source]) => letters.startsWith(source, index));
      if (pair) {
        result += pair[1];
        index += pair[0].length;
        continue;
      }
      const letter = letters[index];
      if (letter === "c") {
        result += /[eiy]/.test(letters[index + 1] || "") ? "س" : "ک";
      } else {
        result += transliterationLetters[letter] || letter;
      }
      index += 1;
    }
    return result;
  }

  const normalized = value.trim().replace(/\s+/g, " ");
  const fullName = nameSpellings[normalized.toLowerCase()];
  if (fullName) return fullName;
  return normalized.replace(/[a-z]+(?:['’][a-z]+)*/gi, transliterateWord);
}

// Draw at 2× pixel density (1600×900) so the downloaded PNG stays sharp on
// phones and in print. Everything is read from the local font and palette.
function drawNameCard(canvas, name, settings, words) {
  const width = 800;
  const height = 450;
  canvas.width = width * 2;
  canvas.height = height * 2;
  const context = canvas.getContext("2d");
  if (!context) return false;
  context.scale(2, 2);
  context.fillStyle = settings.background;
  context.fillRect(0, 0, width, height);

  context.save();
  context.globalAlpha = .1;
  context.strokeStyle = settings.textColor;
  context.lineWidth = 1;
  for (let y = 62; y < height; y += 36) {
    for (let x = 56; x < width; x += 36) {
      context.beginPath();
      context.moveTo(x, y - 10);
      context.lineTo(x + 10, y);
      context.lineTo(x, y + 10);
      context.lineTo(x - 10, y);
      context.closePath();
      context.stroke();
    }
  }
  context.restore();

  const ornament = settings.textColor;
  context.strokeStyle = ornament;
  context.fillStyle = ornament;
  context.globalAlpha = .72;
  context.lineWidth = 1.4;
  if (settings.border) {
    context.strokeRect(22, 22, width - 44, height - 44);
    context.globalAlpha = .42;
    context.strokeRect(32, 32, width - 64, height - 64);
  }
  context.globalAlpha = .2;
  context.beginPath();
  context.ellipse(width / 2, height / 2, 215, 136, 0, 0, Math.PI * 2);
  context.stroke();
  context.globalAlpha = .14;
  context.beginPath();
  context.ellipse(width / 2, height / 2, 185, 112, Math.PI / 4, 0, Math.PI * 2);
  context.stroke();
  context.globalAlpha = 1;

  if (settings.border) {
    for (let x = 48; x <= width - 48; x += 32) {
      for (const y of [32, height - 32]) {
        starPath(context, x, y, 7, 3.2, 4);
        context.globalAlpha = .54;
        context.stroke();
      }
    }
    for (const x of [32, width - 32]) {
      for (const y of [54, height - 54]) {
        starPath(context, x, y, 16, 7, 8);
        context.globalAlpha = .72;
        context.stroke();
        context.globalAlpha = .18;
        context.fill();
      }
    }
  }
  context.globalAlpha = 1;

  const decorationY = height / 2 + 92;
  context.globalAlpha = .62;
  context.lineWidth = 1.2;
  context.beginPath();
  context.moveTo(160, decorationY);
  context.lineTo(340, decorationY);
  context.moveTo(460, decorationY);
  context.lineTo(640, decorationY);
  context.stroke();
  starPath(context, width / 2, decorationY, 12, 5, 8);
  context.stroke();
  context.globalAlpha = 1;

  context.fillStyle = ornament;
  context.direction = persianLetters.test(name) ? "rtl" : "ltr";
  context.textAlign = "center";
  context.textBaseline = "middle";
  let size = settings.size;
  context.font = `${size}px "${settings.font}", serif`;
  if (name) size *= Math.min(1, 640 / Math.max(context.measureText(name).width, 1));
  context.font = `${size}px "${settings.font}", serif`;
  if (name) context.fillText(name, width / 2, height / 2 - 7, 640);
  else {
    context.globalAlpha = .75;
    context.font = `500 25px Vazirmatn, sans-serif`;
    context.fillText(words.empty, width / 2, height / 2 - 7, 640);
    context.globalAlpha = 1;
  }
  context.fillStyle = settings.textColor;
  context.globalAlpha = .72;
  context.font = `500 15px Vazirmatn, sans-serif`;
  context.fillText(words.signature, width / 2, height - 57);
  context.globalAlpha = 1;
  return true;
}

export default function NamePage({ language }) {
  const text = copy[language];
  const [name, setName] = useState("");
  const [font, setFont] = useState(fonts[0]);
  const [textColor, setTextColor] = useState(textColors[0]);
  const [background, setBackground] = useState(backgroundColors[0]);
  const [size, setSize] = useState(118);
  const [border, setBorder] = useState(true);
  const [status, setStatus] = useState("");
  const inputRef = useRef(null);
  const canvasRef = useRef(null);
  const valid = persianLetters.test(name.trim()) || latinLetters.test(name.trim());
  const renderedName = transliterateToPersian(name.trim());
  const settings = { font, textColor, background, size, border };
  const words = {
    empty: text.empty,
    signature: language === "fa" ? "نام‌نویسی پارسی · IRAN NEGASHT" : "PERSIAN LETTERING · IRAN NEGASHT"
  };

  useEffect(() => {
    let cancelled = false;
    async function draw() {
      const currentName = name.trim();
      if (currentName && valid) {
        try {
          await document.fonts.load(`${size}px "${font}"`, renderedName);
          await document.fonts.ready;
        } catch (error) {
          console.error(`Could not load the ${font} font.`, error);
        }
      }
      if (cancelled || !canvasRef.current) return;
      const drawn = drawNameCard(canvasRef.current, valid ? renderedName : "", settings, words);
      if (!drawn) {
        setStatus(text.downloadError);
        return;
      }
      canvasRef.current.setAttribute("aria-label", valid ? `${text.preview}: ${renderedName}, ${font}` : text.empty);
      setStatus(valid ? text.updated : currentName ? text.invalid : "");
    }
    draw();
    return () => { cancelled = true; };
  }, [name, renderedName, font, textColor, background, size, border, language, valid, text]);

  function insertText(value) {
    const input = inputRef.current;
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    const current = input.value;
    let next;
    let cursor;
    if (value === "clear") {
      next = "";
      cursor = 0;
    } else if (value === "backspace") {
      const from = start === end && start > 0 ? start - 1 : start;
      next = current.slice(0, from) + current.slice(end);
      cursor = from;
    } else {
      const inserted = value === "space" ? " " : value;
      const available = 20 - (current.length - (end - start));
      const limited = inserted.slice(0, Math.max(0, available));
      next = current.slice(0, start) + limited + current.slice(end);
      cursor = start + limited.length;
    }
    setName(next);
    window.requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(cursor, cursor);
    });
  }

  async function downloadImage() {
    if (!valid) return;
    try {
      await document.fonts.load(`${size}px "${font}"`, renderedName);
      await document.fonts.ready;
      const canvas = document.createElement("canvas");
      const created = drawNameCard(canvas, renderedName, settings, words);
      if (!created) throw new Error("Canvas rendering is unavailable.");
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Canvas PNG export returned no image.");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "irannegasht-persian-name.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(text.downloadReady);
    } catch (error) {
      console.error("Could not export the Persian name image.", error);
      setStatus(text.downloadError);
    }
  }

  return (
    <>
      <PageHero language={language} pageId="name" title={text.title} description={text.intro} />
      <section className="name-main" aria-labelledby="name-heading">
        <div className="name-intro">
          <h2 id="name-heading">{text.intro}</h2>
          <p>{text.help}</p>
        </div>
        <div className="name-workbench">
          <section className="name-preview" aria-labelledby="preview-heading">
            <h3 id="preview-heading">{text.preview}</h3>
            <div className="name-canvas-wrap"><canvas className="name-canvas" id="name-canvas" ref={canvasRef} width="1600" height="900" role="img" aria-label={text.empty} /></div>
            <p className="name-preview-caption">{valid ? renderedName : text.visualNote}</p>
            <p className="name-status" role="status" aria-live="polite">{status}</p>
            <button className="name-download" type="button" onClick={downloadImage} disabled={!valid}><Icon name="download" size={16} className="btn-icon" />{text.download}</button>
            <p className="name-preview-note">{text.visualNote} · {font}</p>
          </section>
          <section className="name-controls" aria-label={text.field}>
            <div className="name-field">
              <label htmlFor="name-input">{text.field}</label>
              <input ref={inputRef} className="name-input" id="name-input" type="text" maxLength={20} autoComplete="off" spellCheck="false" dir="auto" aria-invalid={Boolean(name.trim()) && !valid} aria-describedby="name-error" placeholder={text.placeholder} value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <p className="name-error" id="name-error" role="alert">{name.trim() && !valid ? text.invalid : ""}</p>
            <fieldset className="name-keyboard-field">
              <legend>{text.keyboard}</legend>
              <div className="persian-keyboard" id="persian-keyboard">
                {letters.map((letter) => <button key={letter} type="button" data-key={letter} aria-label={`${language === "fa" ? "نویسه" : "Letter"} ${letter}`} onClick={() => insertText(letter)}>{letter}</button>)}
                <button className="key-wide" type="button" onClick={() => insertText("space")}>{text.space}</button>
                <button className="key-wide" type="button" aria-label={text.backspace} onClick={() => insertText("backspace")}>⌫</button>
                <button className="key-wide" type="button" onClick={() => insertText("clear")}>{text.clear}</button>
              </div>
            </fieldset>
            <div className="name-options">
              <div className="name-field"><label htmlFor="name-font">{text.font}</label><select id="name-font" value={font} onChange={(event) => setFont(event.target.value)}>{fonts.map((item) => <option key={item}>{item}</option>)}</select></div>
              <div className="name-field"><label htmlFor="name-size">{text.size} <output>{size}</output></label><input id="name-size" type="range" min="64" max="170" value={size} onChange={(event) => setSize(Number(event.target.value))} /></div>
              <div className="name-field"><label htmlFor="name-text-color">{text.textColor}</label><select id="name-text-color" value={textColor} onChange={(event) => setTextColor(event.target.value)}>{textColors.map((color, index) => <option value={color} key={color}>{text.palette[index]}</option>)}</select></div>
              <div className="name-field"><label htmlFor="name-background">{text.background}</label><select id="name-background" value={background} onChange={(event) => setBackground(event.target.value)}>{backgroundColors.map((color, index) => <option value={color} key={color}>{text.backgrounds[index]}</option>)}</select></div>
            </div>
            <label className="name-border-option"><input id="name-border" type="checkbox" checked={border} onChange={(event) => setBorder(event.target.checked)} />{text.border}</label>
          </section>
        </div>
      </section>
    </>
  );
}
