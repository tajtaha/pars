/**
 * Interactive Haft-Sin table: draggable objects, explanations, and a reset.
 */
import React, { useState } from "react";
import { Button } from "antd";
import { haftsinItems } from "../../js/data/haftsin.js";
import "../../css/haftsin.css";
import HaftsinObject from "../components/HaftsinObject.jsx";
import Icon from "../components/Icon.jsx";
import PageHero from "../components/PageHero.jsx";

const essentialItems = haftsinItems.filter((item) => item.isS);
const extraItems = haftsinItems.filter((item) => !item.isS);

const words = {
  fa: {
    title: "سفره هفت‌سین",
    intro: "اقلام را انتخاب کن و سفرهٔ نوروز خودت را بچین.",
    summaryLabel: "هفت قلم اصلی",
    summaryHint: "هر قلم را می‌توانی اضافه یا حذف کنی؛ تغییرها همین‌جا روی سفره دیده می‌شوند.",
    progressLabel: "تعداد اقلام اصلی چیده‌شده",
    addEssentials: "چیدن هفت قلم اصلی",
    clear: "خالی کردن سفره",
    tableHeading: "سفرهٔ تو",
    tableHint: "روی هر قلم روی سفره بزن تا توضیحش را بخوانی.",
    empty: "سفره هنوز خالی است؛ از فهرست کنار یکی را انتخاب کن.",
    countSuffix: "قلم روی سفره",
    centerTitle: "هفت‌سین",
    centerHint: "از هفت قلم اصلی",
    library: "اقلام سفره",
    essentialGroup: "هفت سین",
    essentialHint: "نامشان با «س» آغاز می‌شود",
    extraGroup: "افزودنی‌های رایج",
    extraHint: "بخشی از سفره‌های نوروز",
    add: "افزودن",
    remove: "برداشتن",
    added: "به سفره اضافه شد",
    removed: "از سفره برداشته شد",
    allAdded: "هفت قلم اصلی روی سفره چیده شد.",
    cleared: "سفره خالی شد.",
    meaning: "دربارهٔ این قلم",
    meaningEmpty: "یک قلم را انتخاب کن تا معنی و منبعش را ببینی.",
    source: "منبع",
    sourceName: "دانشنامهٔ ایرانیکا"
  },
  en: {
    title: "Haft-Sin Table",
    intro: "Pick the items and lay out your own Nowruz table.",
    summaryLabel: "Seven essential S items",
    summaryHint: "Add or remove any item; the table updates as you go.",
    progressLabel: "Essential S items placed",
    addEssentials: "Set the seven essentials",
    clear: "Clear the table",
    tableHeading: "Your table",
    tableHint: "Select an item on the table to read about it.",
    empty: "The table is still empty; choose an item from the list.",
    countSuffix: "items on the table",
    centerTitle: "Haft-Sin",
    centerHint: "of seven essentials",
    library: "Table items",
    essentialGroup: "Seven S items",
    essentialHint: "their names begin with S",
    extraGroup: "Common additions",
    extraHint: "found on many Nowruz tables",
    add: "Add",
    remove: "Remove",
    added: "added to the table",
    removed: "removed from the table",
    allAdded: "The seven essential S items are on the table.",
    cleared: "The table has been cleared.",
    meaning: "About this item",
    meaningEmpty: "Select an item to read a short description and its source.",
    source: "Source",
    sourceName: "Encyclopaedia Iranica"
  }
};

// Place items evenly on a circle. With more than eight items the ring is
// widened slightly (36% → 40% of the table) so labels do not collide.
function tablePosition(index, total) {
  const angle = (-90 + (360 * index) / total) * (Math.PI / 180);
  const radius = total > 8 ? 40 : 36;
  return {
    "--haftsin-x": `${50 + Math.cos(angle) * radius}%`,
    "--haftsin-y": `${50 + Math.sin(angle) * radius}%`
  };
}

export default function HaftsinPage({ language }) {
  const text = words[language];
  const isEnglish = language === "en";
  const [selectedIds, setSelectedIds] = useState([]);
  const [detailId, setDetailId] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const formatNumber = (value) => new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(value);
  const itemName = (item) => item.name[language];
  const selectedItems = selectedIds
    .map((id) => haftsinItems.find((item) => item.id === id))
    .filter(Boolean);
  const detailItem = haftsinItems.find((item) => item.id === detailId);
  const essentialCount = essentialItems.filter((item) => selectedIds.includes(item.id)).length;
  const progressText = isEnglish
    ? `${essentialCount} of ${essentialItems.length} essential S items placed`
    : `${formatNumber(essentialCount)} مورد از ${formatNumber(essentialItems.length)} قلم اصلی چیده شده`;

  // Only the seven essential "S" items count toward the progress indicator;
  // the common additions are optional and are never required to finish.
  function toggleItem(item) {
    const wasSelected = selectedIds.includes(item.id);
    setSelectedIds((current) => current.includes(item.id)
      ? current.filter((id) => id !== item.id)
      : [...current, item.id]);
    if (wasSelected) {
      if (detailId === item.id) setDetailId("");
      setAnnouncement(`${itemName(item)} — ${text.removed}`);
    } else {
      setDetailId(item.id);
      setAnnouncement(`${itemName(item)} — ${text.added}`);
    }
  }

  function addEssentials() {
    const essentials = essentialItems.map((item) => item.id);
    const extras = selectedIds.filter((id) => !essentials.includes(id));
    setSelectedIds([...essentials, ...extras]);
    setAnnouncement(text.allAdded);
  }

  function clearTable() {
    setSelectedIds([]);
    setDetailId("");
    setAnnouncement(text.cleared);
  }

  return (
    <>
      <PageHero language={language} pageId="haftsin" title={text.title} description={text.intro} />
      <section className="haftsin-main">
        <div className="haftsin-summary">
          <div className="haftsin-summary-text">
            <strong>{text.summaryLabel}</strong>
            <span>{text.summaryHint}</span>
          </div>
          <div className="haftsin-summary-progress" role="group" aria-label={text.progressLabel}>
            <progress
              max={essentialItems.length}
              value={essentialCount}
              aria-label={text.progressLabel}
              aria-valuetext={progressText}
            >
              {essentialCount}
            </progress>
            <output dir="ltr">{formatNumber(essentialCount)} / {formatNumber(essentialItems.length)}</output>
          </div>
          <div className="haftsin-summary-actions">
            <Button
              className="haftsin-btn is-primary"
              onClick={addEssentials}
              disabled={essentialCount === essentialItems.length}
              icon={<Icon name="sparkle" size={16} />}
            >
              {text.addEssentials}
            </Button>
            <Button
              className="haftsin-btn"
              onClick={clearTable}
              disabled={selectedItems.length === 0}
              icon={<Icon name="close" size={15} />}
            >
              {text.clear}
            </Button>
          </div>
        </div>

        <div className="haftsin-layout">
          <section className="haftsin-table-card" aria-labelledby="haftsin-table-heading">
            <div className="haftsin-table-head">
              <div>
                <h2 id="haftsin-table-heading">{text.tableHeading}</h2>
                <p>{text.tableHint}</p>
              </div>
              <span className="haftsin-table-count">
                <strong>{formatNumber(selectedItems.length)}</strong> {text.countSuffix}
              </span>
            </div>
            <div className={`haftsin-table-wrap${selectedItems.length > 8 ? " is-crowded" : ""}`}>
              <div
                className={`haftsin-table${selectedItems.length === 0 ? " is-empty" : ""}`}
                role="group"
                aria-label={text.tableHeading}
              >
                <div className="haftsin-center" aria-hidden={selectedItems.length > 0 ? "true" : undefined}>
                  <span className="haftsin-center-title">{text.centerTitle}</span>
                  <output dir="ltr">{formatNumber(essentialCount)} / {formatNumber(essentialItems.length)}</output>
                  <small>{text.centerHint}</small>
                </div>
                <p className="haftsin-empty">{text.empty}</p>
                <ul className="haftsin-table-items">
                  {selectedItems.map((item, index) => (
                    <li
                      className="haftsin-table-item"
                      key={item.id}
                      style={tablePosition(index, selectedItems.length)}
                    >
                      <button
                        className="haftsin-table-item-card"
                        type="button"
                        onClick={() => setDetailId(item.id)}
                        aria-label={`${itemName(item)} — ${text.meaning}`}
                      >
                        <HaftsinObject id={item.id} />
                        <span>{itemName(item)}</span>
                      </button>
                      <button
                        className="haftsin-table-remove"
                        type="button"
                        onClick={() => toggleItem(item)}
                        aria-label={`${text.remove} ${itemName(item)}`}
                        title={`${text.remove} ${itemName(item)}`}
                      >
                        <Icon name="close" size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="haftsin-feedback" role="status" aria-live="polite">{announcement}</p>
          </section>

          <aside className="haftsin-side">
            <section className="haftsin-library" aria-labelledby="haftsin-library-heading">
              <div className="haftsin-library-heading">
                <h2 id="haftsin-library-heading">{text.library}</h2>
                <span>{formatNumber(selectedItems.length)} / {formatNumber(haftsinItems.length)}</span>
              </div>
              {[
                { label: text.essentialGroup, hint: text.essentialHint, items: essentialItems },
                { label: text.extraGroup, hint: text.extraHint, items: extraItems }
              ].map((group) => (
                <div className="haftsin-library-group" key={group.label}>
                  <h3>{group.label}<small>{group.hint}</small></h3>
                  <div className="haftsin-item-grid">
                    {group.items.map((item) => {
                      const active = selectedIds.includes(item.id);
                      return (
                        <button
                          className={`haftsin-item-option${active ? " is-active" : ""}`}
                          type="button"
                          key={item.id}
                          aria-pressed={active}
                          onClick={() => toggleItem(item)}
                        >
                          <HaftsinObject id={item.id} />
                          <span className="haftsin-item-name">{itemName(item)}</span>
                          <span className="haftsin-item-action" aria-hidden="true">
                            <Icon name={active ? "check" : "plus"} size={15} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </section>

            <section className="haftsin-meaning" aria-live="polite">
              <h2>{text.meaning}</h2>
              {detailItem ? (
                <>
                  <h3><HaftsinObject id={detailItem.id} /> {itemName(detailItem)}</h3>
                  <p>{detailItem.meaning[language]}</p>
                  <a href={detailItem.source} target="_blank" rel="noreferrer">
                    {text.source}: {text.sourceName} ↗
                  </a>
                </>
              ) : (
                <p>{text.meaningEmpty}</p>
              )}
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
