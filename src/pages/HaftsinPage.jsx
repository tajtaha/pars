import React, { lazy, Suspense, useMemo, useReducer, useState } from "react";
import { haftsinItems } from "../../js/data/haftsin.js";
import "../../css/haftsin.css";
import HaftsinObject from "../components/HaftsinObject.jsx";
import PageHero from "../components/PageHero.jsx";

const HaftsinModelsLayer = lazy(() => import("../components/HaftsinModelsLayer.jsx"));

const words = {
  fa: {
    title: "سفره هفت‌سین", intro: "اقلام را با کشیدن یا انتخاب و جای‌گذاری روی سفره بچین.",
    scene: "چیدمان سفرهٔ نوروز", items: "اقلام سفره", selected: "انتخاب‌شده",
    selectHint: "یک قلم را انتخاب کن، سپس جای آن را روی سفره بزن؛ برای افزودن سریع با صفحه‌کلید Enter بزن.",
    place: "جای‌گذاری در این نقطه",
    clear: "پاک‌کردن سفره", progress: "اقلام چیده‌شده روی سفره", essentialProgress: "پیشرفت هفت‌سین اصلی", meaning: "دربارهٔ این قلم",
    source: "منبع", verify: "نیازمند راستی‌آزمایی", placedLabel: "چیده‌شده", notPlacedLabel: "چیده‌نشده",
    modelFallback: "نمایش سه‌بعدی در دسترس نبود؛ تصویر جایگزین نشان داده می‌شود.",
    full: "همهٔ جایگاه‌ها پر شده‌اند؛ ابتدا یکی را خالی کن.",
    duplicate: "این قلم از قبل روی سفره است.",
    slotNames: ["بالا، راست", "بالا، میانه", "بالا، چپ", "میانه، راست", "میانه", "میانه، چپ", "پایین، راست", "پایین، میانه", "پایین، چپ"]
  },
  en: {
    title: "Haft-Sin Builder", intro: "Drag items or select one and choose a place on the table.",
    scene: "Nowruz table layout", items: "Table items", selected: "Selected",
    selectHint: "Select an item, then choose a table position; press Enter on an item to add it to the next open place.",
    place: "Place item here", empty: "No item has been placed here.",
    clear: "Clear table", progress: "Items placed on the table", essentialProgress: "Seven essential S items", meaning: "About this item",
    source: "Source", verify: "Needs verification", placedLabel: "Placed", notPlacedLabel: "Not placed",
    modelFallback: "3D models are unavailable; illustrated fallbacks are shown.",
    full: "All table places are occupied; remove an item first.",
    duplicate: "That item is already on the table.",
    slotNames: ["Upper left", "Upper center", "Upper right", "Middle left", "Center", "Middle right", "Lower left", "Lower center", "Lower right"]
  }
};

const positions = Array.from({ length: 9 }, (_, index) => `slot-${index + 1}`);

function placementReducer(state, action) {
  if (action.type === "clear") return { placed: {}, status: "" };

  if (action.type === "remove") {
    const placed = { ...state.placed };
    delete placed[action.positionId];
    return { placed, status: "" };
  }

  if (action.type === "place" || action.type === "place-next") {
    if (Object.values(state.placed).includes(action.itemId)) {
      return { ...state, status: action.duplicate };
    }

    const positionId = action.type === "place"
      ? action.positionId
      : action.positions.find((position) => !state.placed[position]);
    if (!positionId || state.placed[positionId]) {
      return { ...state, status: action.full };
    }
    return {
      placed: { ...state.placed, [positionId]: action.itemId },
      status: ""
    };
  }

  return state;
}

export default function HaftsinPage({ language }) {
  const text = words[language];
  const isEnglish = language === "en";
  const [scene, dispatch] = useReducer(placementReducer, { placed: {}, status: "" });
  const { placed, status } = scene;
  const [selectedId, setSelectedId] = useState("");
  const [detailItem, setDetailItem] = useState(null);
  const [modelsReady, setModelsReady] = useState(false);
  const [modelError, setModelError] = useState(false);
  const placedIds = useMemo(() => new Set(Object.values(placed)), [placed]);
  const availableItems = haftsinItems.filter((item) => !placedIds.has(item.id));
  const sevenItems = haftsinItems.filter((item) => item.isS);
  const sevenCount = sevenItems.filter((item) => placedIds.has(item.id)).length;
  const placedCount = Object.keys(placed).length;
  const totalItems = positions.length;
  const percent = Math.round((placedCount / totalItems) * 100);
  const has3DModels = placedCount > 0 && modelsReady;
  const formatNumber = (value) => new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(value);
  const progressText = isEnglish
    ? `${placedCount} of ${totalItems} table places filled`
    : `${formatNumber(placedCount)} مورد از ${formatNumber(totalItems)} جایگاه سفره پر شده`;
  const itemName = (item) => item.name[language];
  const selectedItem = haftsinItems.find((item) => item.id === selectedId);

  function placeAt(positionId, itemId = selectedId) {
    if (!itemId) return;
    dispatch({
      type: "place",
      positionId,
      itemId,
      full: text.full,
      duplicate: text.duplicate
    });
    setSelectedId("");
  }

  function addToNextPlace(itemId) {
    dispatch({
      type: "place-next",
      positions,
      itemId,
      full: text.full,
      duplicate: text.duplicate
    });
    setSelectedId("");
  }

  function removeFrom(positionId) {
    const itemId = placed[positionId];
    dispatch({ type: "remove", positionId });
    if (detailItem?.id === itemId) setDetailItem(null);
  }

  function handleDrop(event, positionId) {
    event.preventDefault();
    const itemId = event.dataTransfer.getData("text/plain");
    if (itemId) placeAt(positionId, itemId);
  }

  function selectItem(item) {
    setSelectedId(item.id);
    setDetailItem(item);
  }

  function clearTable() {
    dispatch({ type: "clear" });
    setSelectedId("");
    setDetailItem(null);
  }

  return (
    <>
      <PageHero language={language} pageId="haftsin" title={text.title} description={text.intro} />
      <section className="haftsin-main">
        <div className="haftsin-progress-card">
          <div className="haftsin-progress-heading"><h2>{text.progress}</h2><output dir="ltr">{formatNumber(placedCount)} / {formatNumber(totalItems)}</output></div>
          <div className="haftsin-progress-track">
            <progress max={totalItems} value={placedCount} aria-label={text.progress} aria-valuetext={progressText}>{percent}%</progress>
          </div>
          <div className="haftsin-essential-progress">
            <span>{text.essentialProgress}</span>
            <output dir="ltr">{formatNumber(sevenCount)} / {formatNumber(sevenItems.length)}</output>
          </div>
          <ol className="haftsin-progress-items" aria-label={text.essentialProgress}>
            {sevenItems.map((item, index) => <li className={placedIds.has(item.id) ? "is-placed" : ""} key={item.id} aria-label={`${formatNumber(index + 1)} — ${itemName(item)}: ${placedIds.has(item.id) ? text.placedLabel : text.notPlacedLabel}`}>{formatNumber(index + 1)}</li>)}
          </ol>
        </div>
        <div className="haftsin-layout">
          <section className="haftsin-scene-card" aria-labelledby="haftsin-scene-heading">
            <div className="haftsin-scene-heading"><h2 id="haftsin-scene-heading">{text.scene}</h2><button className="haftsin-clear" type="button" onClick={clearTable} disabled={Object.keys(placed).length === 0}>{text.clear}</button></div>
            <div className="haftsin-scene">
              <div className={`haftsin-table-surface${has3DModels ? " has-3d-models" : ""}`} role="group" aria-label={text.scene}>
                {placedCount > 0 && <Suspense fallback={null}><HaftsinModelsLayer placed={placed} onReady={() => setModelsReady(true)} onFailure={() => setModelError(true)} /></Suspense>}
                {positions.map((position, index) => {
                  const item = haftsinItems.find((candidate) => candidate.id === placed[position]);
                  return (
                    <div className={`haftsin-slot${selectedId ? " has-selection" : ""}${item ? " is-occupied" : ""}`} key={position} data-position-id={position} onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, position)}>
                      {item ? (
                        <div className="haftsin-placed">
                          <button className="haftsin-placed-item" type="button" onClick={() => setDetailItem(item)} aria-label={`${itemName(item)} — ${text.meaning}`}>
                            <HaftsinObject id={item.id} /><span>{itemName(item)}</span>
                          </button>
                          <button className="haftsin-remove" type="button" onClick={() => removeFrom(position)} aria-label={`${isEnglish ? "Remove" : "برداشتن"} ${itemName(item)}`}>×</button>
                        </div>
                      ) : (
                        <button className="haftsin-place-button" type="button" onClick={() => placeAt(position)} disabled={!selectedId} aria-label={`${text.place}: ${text.slotNames[index]}`}>
                          <span aria-hidden="true">＋</span><span>{text.slotNames[index]}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <span className="haftsin-table-caption" aria-hidden="true">✦　{isEnglish ? "NOWRUZ" : "نوروز"}　✦</span>
            </div>
            {modelError && <p className="haftsin-model-error" role="status">{text.modelFallback}</p>}
          </section>
          <aside className="haftsin-item-panel">
            <section className="haftsin-library" aria-labelledby="haftsin-items-heading">
              <div className="haftsin-items-heading"><h2 id="haftsin-items-heading">{text.items}</h2><span>{availableItems.length}</span></div>
              <p>{text.selectHint}</p>
              <div className="haftsin-item-list">
                {availableItems.map((item) => (
                  <button
                    className={`haftsin-item-option${selectedId === item.id ? " is-selected" : ""}`}
                    type="button"
                    key={item.id}
                    draggable
                    aria-pressed={selectedId === item.id}
                    onClick={() => selectItem(item)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        addToNextPlace(item.id);
                      }
                    }}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", item.id);
                      event.dataTransfer.effectAllowed = "move";
                      setSelectedId(item.id);
                    }}
                  >
                    <HaftsinObject id={item.id} /><span>{itemName(item)}</span>{item.isS && <span className="haftsin-s-badge" aria-label={isEnglish ? "One of the seven S items" : "یکی از هفت‌سین"}>S</span>}
                  </button>
                ))}
              </div>
            </section>
            <section className="haftsin-meaning" aria-live="polite">
              <h2>{text.meaning}</h2>
              {detailItem
                ? <>
                  <h3><HaftsinObject id={detailItem.id} /> {itemName(detailItem)}</h3>
                  <p>{detailItem.meaning[language]}</p>
                  {detailItem.needsVerification && <span className="haftsin-verify">{text.verify}</span>}
                  <a href={detailItem.source} target="_blank" rel="noreferrer">{text.source}: {isEnglish ? "Encyclopaedia Iranica" : "دانشنامهٔ ایرانیکا"} ↗</a>
                </>
                : <p>{isEnglish ? "Select an item to read a short description." : "برای خواندن توضیح کوتاه، یکی از اقلام را انتخاب کن."}</p>}
            </section>
            <p className="haftsin-placement-feedback" role="status" aria-live="polite">{status}</p>
            <p className="haftsin-status" aria-label={selectedItem ? `${text.selected}: ${itemName(selectedItem)}` : undefined}>{selectedItem ? itemName(selectedItem) : ""}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
