/**
 * Procedural Persian pattern studio: seeds, palettes, symmetry, and SVG/PNG export.
 */
import React, { useRef, useState } from "react";
import "../../css/pattern.css";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";

const presets = [
  { id: "turquoise", fa: "فیروزه‌ای", en: "Turquoise", color: "#3a8986" },
  { id: "lapis", fa: "لاجوردی", en: "Lapis", color: "#174f66" },
  { id: "saffron", fa: "زعفرانی", en: "Saffron", color: "#d7a64c" },
  { id: "ivory", fa: "عاجی", en: "Ivory", color: "#f7f5ef" },
  { id: "brick", fa: "آجری", en: "Brick", color: "#984b3c" }
];
const initial = { symmetry: 8, type: "rosette", thickness: 3, layers: 3, colorCount: 3, colors: ["#3a8986", "#174f66", "#d7a64c"], rotation: 0 };
const symmetryValues = [4, 6, 8, 10, 12];
const designRecipes = [
  { id: "blue-garden", fa: "باغ آبی", en: "Blue garden", symmetry: 8, type: "rosette", layers: 4, colors: ["#174f66", "#3a8986", "#f7f5ef"] },
  { id: "saffron-sun", fa: "خورشید زعفرانی", en: "Saffron sun", symmetry: 10, type: "interlaced", layers: 3, colors: ["#d7a64c", "#984b3c", "#f7f5ef"] },
  { id: "midnight-tile", fa: "کاشی شب", en: "Midnight tile", symmetry: 12, type: "tile", layers: 4, colors: ["#174f66", "#d7a64c", "#fffefa"] },
  { id: "pomegranate", fa: "انار و فیروزه", en: "Pomegranate & turquoise", symmetry: 6, type: "rosette", layers: 5, colors: ["#984b3c", "#3a8986", "#f7f5ef"] }
];

const words = {
  fa: {
    title: "استودیو نقش", intro: "یک نقش زنده بساز: رنگ، تقارن و لایه‌ها را تغییر بده؛ بعد آن را بچرخان و بارگیری کن.",
    symmetry: "تقارن", type: "گونه نقش", thickness: "ضخامت خط", layers: "لایه‌ها", colors: "رنگ‌ها",
    colorCount: "تعداد رنگ‌ها", two: "دو رنگ", three: "سه رنگ", random: "غافلگیرم کن", reset: "از نو",
    recipes: "از یک ترکیب شروع کن", rotate: "چرخاندن نقش", rotateHint: "نقش را یک گام بچرخان",
    howTo: "۱. یک ترکیب رنگ انتخاب کن  ·  ۲. تقارن و لایه‌ها را بساز  ·  ۳. نقش را بچرخان و خروجی بگیر",
    seamless: "پیش‌نمایش کاشیِ تکرارشونده ۳×۳", downloadSvg: "بارگیری SVG", downloadPng: "بارگیری PNG با وضوح بالا",
    wallpaper: "بارگیری تصویر پس‌زمینه", rosette: "گل‌نقش {n/k}", interlaced: "خطوط درهم‌تنیده", tile: "کاشی تکرارشونده",
    geometry: "این نقش الگوریتمی از چندضلعی‌های منظم و چرخش‌های برابر پیرامون مرکز ساخته می‌شود. تعداد محورهای چرخش با مقدار تقارن انتخاب‌شده هماهنگ است.",
    verification: "این نقش یک تمرین هندسی امروزی است، نه بازسازی یک نقش تاریخی مشخص.",
    status: "پیش‌نمایش به‌روز شد.", downloadReady: "فایل برای دریافت آماده شد.", exportError: "ساخت فایل ممکن نشد؛ دوباره تلاش کن.",
    preview: "پیش‌نمایش نقش هندسی", line: "رنگ خط", colorName: "رنگ"
  },
  en: {
    title: "Pattern Studio", intro: "Build a living geometric motif: tune its colors, symmetry and layers, then turn and export it.",
    symmetry: "Symmetry", type: "Pattern type", thickness: "Line thickness", layers: "Layers", colors: "Colors",
    colorCount: "Number of colors", two: "Two colors", three: "Three colors", random: "Surprise me", reset: "Start over",
    recipes: "Start with a color story", rotate: "Turn the motif", rotateHint: "Rotate the motif by one symmetry step",
    howTo: "1. Pick a color story  ·  2. Shape its symmetry and layers  ·  3. Turn and export your design",
    seamless: "Seamless 3×3 tile preview", downloadSvg: "Download SVG", downloadPng: "Download high-resolution PNG",
    wallpaper: "Download as wallpaper", rosette: "Star polygon {n/k} rosette", interlaced: "Interlaced lines", tile: "Repeating tile",
    geometry: "This procedural design uses regular polygons and equal rotations around a center. The selected symmetry sets the number of repeated rotational axes.",
    verification: "This is a contemporary geometric exercise, not a reconstruction of a specific historical pattern.",
    status: "Preview updated.", downloadReady: "Your file is ready to download.", exportError: "Could not create the file. Please try again.",
    preview: "Geometric pattern preview", line: "Line color", colorName: "Color"
  }
};

// Regular polygon as an SVG path string on a 200×200 canvas. The first vertex
// sits at the top (rotation -90°), matching the star polygons below.
function polygonPath(n, radius, rotation = -Math.PI / 2) {
  return Array.from({ length: n }, (_, index) => {
    const angle = rotation + (2 * Math.PI * index) / n;
    const x = 100 + radius * Math.cos(angle);
    const y = 100 + radius * Math.sin(angle);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(" ") + " Z";
}

// A {n/k} star polygon can split into several separate strokes when n and k
// share a factor. `seen` visits each vertex once per stroke and skips strokes
// already drawn, which is why the output is an array of paths, not one path.
function starPolygonPaths(n, step, radius) {
  const paths = [];
  const seen = new Set();
  for (let start = 0; start < n; start += 1) {
    if (seen.has(start)) continue;
    let index = start;
    const points = [];
    do {
      seen.add(index);
      const angle = -Math.PI / 2 + (2 * Math.PI * index) / n;
      points.push(`${index === start ? "M" : "L"}${(100 + radius * Math.cos(angle)).toFixed(2)},${(100 + radius * Math.sin(angle)).toFixed(2)}`);
      index = (index + step) % n;
    } while (index !== start);
    paths.push(`${points.join(" ")} Z`);
  }
  return paths;
}

// Emit the motif as SVG strokes only (no bitmap data): the same tree feeds the
// live preview, the 3×3 seamless tile, and the SVG/PNG exports.
function PatternMotif({ settings }) {
  const n = settings.symmetry;
  const palette = settings.colors.slice(0, settings.colorCount);
  const step = n > 6 ? 3 : 2;
  const starPaths = starPolygonPaths(n, step, 83);
  const ornaments = [];

  if (settings.type === "rosette") {
    for (let layer = 0; layer < settings.layers; layer += 1) {
      const radius = 83 - layer * 11;
      const layerPaths = starPolygonPaths(n, step, radius);
      ornaments.push(<path key={`star-${layer}`} d={layerPaths.join(" ")} fill="none" stroke={palette[layer % palette.length]} strokeWidth={settings.thickness} strokeLinejoin="round" />);
      ornaments.push(<path key={`ring-${layer}`} d={polygonPath(n, radius * .56, Math.PI / n)} fill="none" stroke={palette[(layer + 1) % palette.length]} strokeWidth={Math.max(1, settings.thickness * .7)} />);
    }
    ornaments.push(<path key="outer" d={polygonPath(n, 94)} fill="none" stroke={palette[0]} strokeWidth={Math.max(1, settings.thickness * .55)} />);
  } else if (settings.type === "interlaced") {
    for (let layer = 0; layer < settings.layers + 1; layer += 1) {
      const radius = 89 - layer * 12;
      ornaments.push(<path key={`ring-${layer}`} d={polygonPath(n, radius)} fill="none" stroke={palette[layer % palette.length]} strokeWidth={settings.thickness} />);
      ornaments.push(...starPolygonPaths(n, step, radius * .84).map((path, index) => (
        <path key={`weave-${layer}-${index}`} d={path} fill="none" stroke={palette[(layer + index + 1) % palette.length]} strokeWidth={Math.max(1, settings.thickness * .7)} strokeDasharray={`${settings.thickness * 4} ${settings.thickness * 1.4}`} strokeDashoffset={layer % 2 ? settings.thickness * 2 : 0} strokeLinejoin="round" />
      )));
    }
  } else {
    ornaments.push(<path key="tile-border" d="M0 0H200V200H0Z M0 0L200 200 M200 0L0 200 M100 0V200 M0 100H200" fill="none" stroke={palette[1 % palette.length]} strokeWidth={settings.thickness * .6} />);
    ornaments.push(...starPaths.map((path, index) => <path key={`tile-star-${index}`} d={path} transform={`translate(${index % 2 ? 200 : 0} ${Math.floor(index / 2) * 200})`} fill="none" stroke={palette[index % palette.length]} strokeWidth={settings.thickness} strokeLinejoin="round" />));
    for (let layer = 0; layer < settings.layers; layer += 1) {
      ornaments.push(<path key={`tile-rosette-${layer}`} d={polygonPath(n, 78 - layer * 12)} fill="none" stroke={palette[layer % palette.length]} strokeWidth={settings.thickness} />);
      ornaments.push(<path key={`tile-cross-${layer}`} d={starPolygonPaths(n, step, 67 - layer * 10).join(" ")} fill="none" stroke={palette[(layer + 1) % palette.length]} strokeWidth={Math.max(1, settings.thickness * .65)} />);
    }
  }

  return (
    <g
      style={{
        transform: `rotate(${settings.rotation}deg)`,
        transformOrigin: "100px 100px",
        transition: "transform .42s cubic-bezier(.2,.8,.2,1)"
      }}
    >
      {ornaments}
    </g>
  );
}

function PatternSvg({ settings, tiled, svgRef, label }) {
  const viewSize = tiled ? 600 : 200;
  const patternId = `irannegasht-pattern-${settings.symmetry}-${settings.type}`;
  return (
    <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${viewSize} ${viewSize}`} role="img" aria-label={label} className="pattern-artwork">
      <title>{label}</title>
      <defs>
        <pattern id={patternId} width="200" height="200" patternUnits="userSpaceOnUse">
          <rect width="200" height="200" fill={presets.find((color) => color.color === settings.colors[0])?.color === "#f7f5ef" ? "#fffefa" : "#f7f5ef"} />
          <PatternMotif settings={settings} />
        </pattern>
      </defs>
      <rect width={viewSize} height={viewSize} fill={`url(#${patternId})`} />
    </svg>
  );
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

export default function PatternPage({ language }) {
  const text = words[language];
  const isEnglish = language === "en";
  const [settings, setSettings] = useState(initial);
  const [tiled, setTiled] = useState(false);
  const [status, setStatus] = useState(text.status);
  const [recipeId, setRecipeId] = useState("");
  const svgRef = useRef(null);
  const label = `${text.preview}: ${settings.symmetry}-fold ${text[settings.type]}`;

  function update(key, value) {
    setSettings((current) => ({ ...current, [key]: value }));
    setRecipeId("");
    setStatus(text.status);
  }

  function updateColor(index, color) {
    setSettings((current) => {
      const next = [...current.colors];
      next[index] = color;
      return { ...current, colors: next };
    });
    setRecipeId("");
    setStatus(text.status);
  }

  function applyRecipe(recipe) {
    setSettings({
      symmetry: recipe.symmetry,
      type: recipe.type,
      thickness: 3,
      layers: recipe.layers,
      colorCount: 3,
      colors: [...recipe.colors],
      rotation: 0
    });
    setRecipeId(recipe.id);
    setTiled(false);
    setStatus(text.status);
  }

  function rotateMotif() {
    setSettings((current) => ({
      ...current,
      rotation: (current.rotation + 360 / current.symmetry) % 360
    }));
    setRecipeId("");
    setStatus(text.status);
  }

  function randomize() {
    const choice = (values) => values[Math.floor(Math.random() * values.length)];
    const palette = [...presets].sort(() => Math.random() - .5).map((item) => item.color);
    setSettings({
      symmetry: choice(symmetryValues),
      type: choice(["rosette", "interlaced", "tile"]),
      thickness: choice([2, 3, 4, 5]),
      layers: choice([2, 3, 4, 5]),
      colorCount: choice([2, 3]),
      colors: palette,
      rotation: 0
    });
    setRecipeId("");
    setStatus(text.status);
  }

  function reset() {
    setSettings(initial);
    setRecipeId("");
    setTiled(false);
    setStatus(text.status);
  }

  function getSvgMarkup(wallpaper = false) {
    const node = svgRef.current;
    if (!node) throw new Error("Pattern preview is not ready.");
    const clone = node.cloneNode(true);
    clone.classList.remove("is-unfolding");
    const rootSize = wallpaper ? 600 : tiled ? 600 : 200;
    clone.setAttribute("viewBox", `0 0 ${rootSize} ${rootSize}`);
    clone.setAttribute("width", String(rootSize));
    clone.setAttribute("height", String(rootSize));
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const backgrounds = clone.querySelectorAll("rect");
    const canvasRect = backgrounds[backgrounds.length - 1];
    canvasRect.setAttribute("width", String(rootSize));
    canvasRect.setAttribute("height", String(rootSize));
    clone.querySelector("title").textContent = label;
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadSvg() {
    try {
      downloadBlob(new Blob([getSvgMarkup()], { type: "image/svg+xml;charset=utf-8" }), "irannegasht-geometric-pattern.svg");
      setStatus(text.downloadReady);
    } catch (error) {
      console.error("Could not export the pattern as SVG.", error);
      setStatus(text.exportError);
    }
  }

  function downloadPng(wallpaper = false) {
    try {
      const markup = getSvgMarkup(wallpaper);
      const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = wallpaper ? 2400 : tiled ? 1800 : 1200;
        canvas.height = wallpaper ? 2400 : tiled ? 1800 : 1200;
        const context = canvas.getContext("2d");
        if (!context) {
          URL.revokeObjectURL(url);
          setStatus(text.exportError);
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => {
          URL.revokeObjectURL(url);
          if (!blob) {
            setStatus(text.exportError);
            return;
          }
          downloadBlob(blob, wallpaper ? "irannegasht-seamless-wallpaper.png" : "irannegasht-geometric-pattern.png");
          setStatus(text.downloadReady);
        }, "image/png");
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        setStatus(text.exportError);
      };
      image.src = url;
    } catch (error) {
      console.error("Could not export the pattern as PNG.", error);
      setStatus(text.exportError);
    }
  }

  return (
    <>
      <PageHero language={language} pageId="pattern" title={text.title} description={text.intro} />
      <section className="pattern-main" aria-label={text.title}>
        <div className="pattern-explanation">
          <div>
            <p>{text.geometry}</p>
            <strong>{text.howTo}</strong>
          </div>
          <span>{text.verification}</span>
        </div>
        <section className="pattern-recipes" aria-labelledby="pattern-recipes-title">
          <h2 id="pattern-recipes-title">{text.recipes}</h2>
          <div className="pattern-recipe-list">
            {designRecipes.map((recipe) => (
              <button
                type="button"
                className={`pattern-recipe${recipeId === recipe.id ? " is-selected" : ""}`}
                key={recipe.id}
                aria-pressed={recipeId === recipe.id}
                onClick={() => applyRecipe(recipe)}
              >
                <span className="pattern-recipe-swatches" aria-hidden="true">
                  {recipe.colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}
                </span>
                <span>{recipe[language]}</span>
              </button>
            ))}
          </div>
        </section>
        <div className="pattern-workbench">
          <section className="pattern-preview-card">
            <div className="pattern-preview-heading">
              <h2>{text.preview}</h2>
              <button className="pattern-rotate" type="button" onClick={rotateMotif} title={text.rotateHint}>⟳ {text.rotate}</button>
            </div>
            <div className={`pattern-preview${tiled ? " is-tiled" : ""}`}>
              <PatternSvg settings={settings} tiled={tiled} svgRef={svgRef} label={label} />
            </div>
            <p className="pattern-status" role="status" aria-live="polite">{status}</p>
            <div className="pattern-downloads">
              <button type="button" onClick={downloadSvg}><Icon name="download" size={16} className="btn-icon" />{text.downloadSvg}</button>
              <button type="button" onClick={() => downloadPng(false)}><Icon name="download" size={16} className="btn-icon" />{text.downloadPng}</button>
              <button type="button" onClick={() => downloadPng(true)}><Icon name="download" size={16} className="btn-icon" />{text.wallpaper}</button>
            </div>
          </section>
          <section className="pattern-controls" aria-label={isEnglish ? "Pattern controls" : "تنظیمات نقش"}>
            <div className="pattern-field"><label htmlFor="pattern-symmetry">{text.symmetry}</label><select id="pattern-symmetry" value={settings.symmetry} onChange={(event) => update("symmetry", Number(event.target.value))}>{symmetryValues.map((value) => <option key={value} value={value}>{isEnglish ? `${value}-fold` : `${value} پر`}</option>)}</select></div>
            <div className="pattern-field"><label htmlFor="pattern-type">{text.type}</label><select id="pattern-type" value={settings.type} onChange={(event) => update("type", event.target.value)}><option value="rosette">{text.rosette}</option><option value="interlaced">{text.interlaced}</option><option value="tile">{text.tile}</option></select></div>
            <div className="pattern-field"><label htmlFor="pattern-thickness">{text.thickness} <output>{settings.thickness}</output></label><input id="pattern-thickness" type="range" min="1" max="8" value={settings.thickness} onChange={(event) => update("thickness", Number(event.target.value))} /></div>
            <div className="pattern-field"><label htmlFor="pattern-layers">{text.layers} <output>{settings.layers}</output></label><input id="pattern-layers" type="range" min="1" max="5" value={settings.layers} onChange={(event) => update("layers", Number(event.target.value))} /></div>
            <fieldset className="pattern-color-options">
              <legend>{text.colorCount}</legend>
              <label><input type="radio" name="color-count" value="2" checked={settings.colorCount === 2} onChange={() => update("colorCount", 2)} />{text.two}</label>
              <label><input type="radio" name="color-count" value="3" checked={settings.colorCount === 3} onChange={() => update("colorCount", 3)} />{text.three}</label>
            </fieldset>
            <fieldset className="pattern-colors">
              <legend>{text.colors}</legend>
              {settings.colors.slice(0, settings.colorCount).map((color, index) => (
                <div className="pattern-color-row" key={`color-${index}`}>
                  <label htmlFor={`preset-${index}`}>{text.colorName} {index + 1}</label>
                  <select id={`preset-${index}`} value={presets.some((item) => item.color === color) ? color : "custom"} onChange={(event) => {
                    if (event.target.value !== "custom") updateColor(index, event.target.value);
                  }}>
                    {presets.map((preset) => <option value={preset.color} key={preset.id}>{preset[language]}</option>)}
                    <option value="custom">{isEnglish ? "Custom" : "سفارشی"}</option>
                  </select>
                  <input type="color" aria-label={`${text.colorName} ${index + 1}`} value={color} onChange={(event) => updateColor(index, event.target.value)} />
                </div>
              ))}
            </fieldset>
            <label className="pattern-toggle"><input type="checkbox" checked={tiled} onChange={(event) => setTiled(event.target.checked)} />{text.seamless}</label>
            <div className="pattern-buttons">
              <button type="button" className="pattern-random" onClick={randomize}>{text.random}</button>
              <button type="button" className="pattern-reset" onClick={reset}>{text.reset}</button>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
