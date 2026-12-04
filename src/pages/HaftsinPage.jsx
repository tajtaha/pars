import React, { useMemo, useReducer, useState } from "react";
import { haftsinItems } from "../../js/data/haftsin.js";
import HaftsinObject from "../components/HaftsinObject.jsx";
import PageHero from "../components/PageHero.jsx";

const words = {
  fa: {
    title: "سفره هفت‌سین", intro: "اقلام را با کشیدن یا انتخاب و جای‌گذاری روی سفره بچین.",
    scene: "چیدمان سفرهٔ نوروز", items: "اقلام سفره", selected: "انتخاب‌شده",
    selectHint: "یک قلم را انتخاب کن، سپس جای آن را روی سفره بزن؛ برای افزودن سریع با صفحه‌کلید Enter بزن.",
    place: "جای‌گذاری در این نقطه", empty: "برای این جایگاه، قلمی انتخاب نشده است.",
    clear: "پاک‌کردن سفره", progress: "اقلام هفت‌سین چیده‌شده", meaning: "دربارهٔ این قلم",
    source: "منبع", verify: "نیازمند راستی‌آزمایی",
    noItem: "ابتدا یک قلم از فهرست انتخاب کن.", full: "همهٔ جایگاه‌ها پر شده‌اند؛ ابتدا یکی را خالی کن.",
    duplicate: "این قلم از قبل روی سفره است.",
    placed: "قلم روی سفره قرار گرفت.", removed: "قلم از سفره برداشته شد.",
    slotNames: ["بالا، راست", "بالا، میانه", "بالا، چپ", "میانه، راست", "میانه", "میانه، چپ", "پایین، راست", "پایین، میانه", "پایین، چپ"]
  },
  en: {
    title: "Haft-Sin Builder", intro: "Drag items or select one and choose a place on the table.",
    scene: "Nowruz table layout", items: "Table items", selected: "Selected",
    selectHint: "Select an item, then choose a table position; press Enter on an item to add it to the next open place.",
    place: "Place item here", empty: "No item has been placed here.",
    clear: "Clear table", progress: "Haft-Sin items placed", meaning: "About this item",
    source: "Source", verify: "Needs verification",
    noItem: "Select an item from the list first.", full: "All table places are occupied; remove an item first.",
    duplicate: "That item is already on the table.",
    placed: "Item placed on the table.", removed: "Item removed from the table.",
    slotNames: ["Upper right", "Upper center", "Upper left", "Middle right", "Center", "Middle left", "Lower right", "Lower center", "Lower left"]
  }
};

const positions = Array.from({ length: 9 }, (_, index) => `slot-${index + 1}`);

function placementReducer(state, action) {
  if (action.type === "message") return { ...state, status: action.message };
  if (action.type === "clear") return { placed: {}, status: "" };

  if (action.type === "remove") {
    const placed = { ...state.placed };
    delete placed[action.positionId];
    return { placed, status: action.message };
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
      status: action.message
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
  const placedIds = useMemo(() => new Set(Object.values(placed)), [placed]);
  const availableItems = haftsinItems.filter((item) => !placedIds.has(item.id));
  const sevenItems = haftsinItems.filter((item) => item.isS);
  const sevenCount = sevenItems.filter((item) => placedIds.has(item.id)).length;
  const percent = Math.round((sevenCount / 7) * 100);
  const progressText = isEnglish
    ? `${sevenCount} of 7 essential S items placed`
    : `${new Intl.NumberFormat("fa-IR").format(sevenCount)} مورد از ۷ قلم اصلی چیده شده`;
  const itemName = (item) => item.name[language];

  function placeAt(positionId, itemId = selectedId) {
    if (!itemId) {
      dispatch({ type: "message", message: text.noItem });
      return;
    }
    dispatch({
      type: "place",
      positionId,
      itemId,
      full: text.full,
      duplicate: text.duplicate,
      message: text.placed
    });
    setSelectedId("");
  }

  function addToNextPlace(itemId) {
    dispatch({
      type: "place-next",
      positions,
      itemId,
      full: text.full,
      duplicate: text.duplicate,
      message: text.placed
    });
    setSelectedId("");
  }

  function removeFrom(positionId) {
    const itemId = placed[positionId];
    dispatch({ type: "remove", positionId, message: itemId ? text.removed : "" });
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
    dispatch({ type: "message", message: isEnglish ? `${itemName(item)} ${text.selected.toLowerCase()}.` : `${itemName(item)} انتخاب شد.` });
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
          <div className="haftsin-progress-heading"><h2>{text.progress}</h2><output dir={isEnglish ? "ltr" : "rtl"}>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(sevenCount)} / {new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(7)}</output></div>
          <div className="haftsin-progress-track">
            <progress max="7" value={sevenCount} aria-label={text.progress} aria-valuetext={progressText}>{percent}%</progress>
          </div>
          <div className="haftsin-progress-items" aria-hidden="true">
            {sevenItems.map((item, index) => <span className={placedIds.has(item.id) ? "is-placed" : ""} key={item.id}>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(index + 1)}</span>)}
          </div>
        </div>
        <div className="haftsin-layout">
          <section className="haftsin-scene-card" aria-labelledby="haftsin-scene-heading">
            <div className="haftsin-scene-heading"><h2 id="haftsin-scene-heading">{text.scene}</h2><button className="haftsin-clear" type="button" onClick={clearTable} disabled={Object.keys(placed).length === 0}>{text.clear}</button></div>
            <div className="haftsin-scene">
              <div className="haftsin-table-surface" role="grid" aria-label={text.scene}>
                {positions.map((position, index) => {
                  const item = haftsinItems.find((candidate) => candidate.id === placed[position]);
                  return (
                    <div className={`haftsin-slot${selectedId ? " has-selection" : ""}${item ? " is-occupied" : ""}`} key={position} role="gridcell" onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, position)}>
                      {item ? (
                        <div className="haftsin-placed">
                          <button className="haftsin-placed-item" type="button" onClick={() => setDetailItem(item)} aria-label={`${itemName(item)} — ${text.meaning}`}>
                            <HaftsinObject id={item.id} /><span>{itemName(item)}</span>
                          </button>
                          <button className="haftsin-remove" type="button" onClick={() => removeFrom(position)} aria-label={`${isEnglish ? "Remove" : "برداشتن"} ${itemName(item)}`}>×</button>
                        </div>
                      ) : (
                        <button className="haftsin-place-button" type="button" onClick={() => placeAt(position)} aria-label={`${text.place}: ${text.slotNames[index]}`}>
                          <span aria-hidden="true">＋</span><span>{text.slotNames[index]}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <span className="haftsin-table-caption" aria-hidden="true">✦　{isEnglish ? "NOWRUZ" : "نوروز"}　✦</span>
            </div>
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
            <p className="haftsin-status" role="status" aria-live="polite">{status}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
