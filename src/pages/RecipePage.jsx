/**
 * Single recipe view with scalable ingredient quantities and a print layout.
 */
import React, { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { recipes } from "../../js/data/recipes.js";
import { recipePhotos } from "../data/recipePhotos.js";
import "../../css/cuisine.css";

const text = {
  fa: {
    intro: "دستور خانگی؛ مقدارها تقریبی‌اند و با ذائقه تنظیم می‌شوند.", servings: "تعداد نفرات", ingredients: "مواد لازم",
    steps: "روش آماده‌سازی", check: "انتخاب همهٔ مواد", stepMode: "حالت مرحله‌به‌مرحله", previous: "مرحلهٔ پیشین",
    next: "مرحلهٔ بعد", print: "چاپ دستور", allergy: "یادداشت حساسیت: پیش از پخت، مواد و برچسب محصولات را بررسی کن.",
    missing: "این دستور پیدا نشد.", back: "بازگشت به خوراک", verify: "دستور خانگی",
    reference: "مقدارها برای چهار نفر نوشته شده‌اند و با تغییر تعداد نفرات به‌طور خودکار مقیاس می‌شوند. برای نتیجهٔ دلخواه، چاشنی را به ذائقه تنظیم کن.", step: "مرحله", photoCredit: "عکس:",
    tips: "نکته‌های آشپزی", variations: "گونه‌های محلی", variationNote: "دستورهای خانگی در شهرها و خانواده‌ها متفاوت‌اند؛ این نسخه یکی از شکل‌های رایج است.",
    related: "بیشتر در همین زمینه"
  },
  en: {
    intro: "A home-style recipe; quantities are approximate and can be adjusted to taste.", servings: "Servings", ingredients: "Ingredients",
    steps: "Method", check: "Mark each ingredient", stepMode: "Step-by-step mode", previous: "Previous step",
    next: "Next step", print: "Print recipe", allergy: "Allergy note: check ingredients and product labels before cooking.",
    missing: "This recipe was not found.", back: "Back to cuisine", verify: "Home-style recipe",
    reference: "Quantities are written for four servings and scale automatically with the serving count. Adjust seasoning to taste.", step: "Step", photoCredit: "Photo:",
    tips: "Cooking notes", variations: "Local variations", variationNote: "Home recipes differ between cities and families; this is one common version.",
    related: "More in this section"
  }
};

function formatAmount(amount, servings, language) {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US", { maximumFractionDigits: 2 })
    .format(amount * servings / 4);
}

export default function RecipePage({ language, recipeId }) {
  const [servings, setServings] = useState(4);
  const [checked, setChecked] = useState([]);
  const [stepMode, setStepMode] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const recipe = recipes.find((item) => item.id === recipeId);
  const photo = recipeId ? recipePhotos[recipeId] : null;
  const labels = text[language];

  if (!recipe) {
    return (
      <>
        <PageHero language={language} pageId="recipe" title={labels.missing} description={labels.intro} />
        <p className="recipe-missing"><a href="./cuisine.html">{labels.back}</a></p>
      </>
    );
  }

  const toggleIngredient = (id) => setChecked((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);

  return (
    <>
      <PageHero language={language} pageId="recipe" title={recipe.name[language]} description={`${recipe.region[language]} · ${labels.intro}`} />
      <article className="recipe-detail">
        <p className="recipe-verify">{labels.verify}</p>
        {photo && (
          <figure className="recipe-photo">
            <img src={photo.src} alt={photo.alt[language]} loading="eager" decoding="async" />
            <figcaption><span>{labels.photoCredit}</span> <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit} · {photo.license} ↗</a></figcaption>
          </figure>
        )}
        <p>{recipe.historyNote[language]}</p>
        <div className="recipe-detail-tools">
          <label>{labels.servings}
            <input type="number" min="1" max="16" value={servings} onChange={(event) => setServings(Math.min(16, Math.max(1, Number(event.target.value) || 1)))} />
          </label>
          <button type="button" onClick={() => setStepMode((value) => !value)} aria-pressed={stepMode}>{labels.stepMode}</button>
          <button type="button" onClick={() => window.print()}>{labels.print}</button>
        </div>
        <div className="recipe-detail-grid">
          <section aria-labelledby="recipe-ingredients-heading">
            <h2 id="recipe-ingredients-heading">{labels.ingredients}</h2>
            <ul className="recipe-ingredients">
              {recipe.ingredients.map((item) => (
                <li key={item.id}>
                  <label>
                    <input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggleIngredient(item.id)} />
                    <span>{item.name[language]}</span>
                    <bdi dir="ltr">{formatAmount(item.amount, servings, language)} {item.unit[language]}</bdi>
                  </label>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="recipe-steps-heading">
            <h2 id="recipe-steps-heading">{labels.steps}</h2>
            {stepMode ? (
              <div className="recipe-step-mode" aria-live="polite">
                <p>{labels.step} <bdi dir="ltr">{stepIndex + 1} / {recipe.steps.length}</bdi></p>
                <p>{recipe.steps[stepIndex][language]}</p>
                <div>
                  <button type="button" disabled={stepIndex === 0} onClick={() => setStepIndex((index) => index - 1)}>{labels.previous}</button>
                  <button type="button" disabled={stepIndex === recipe.steps.length - 1} onClick={() => setStepIndex((index) => index + 1)}>{labels.next}</button>
                </div>
              </div>
            ) : <ol className="recipe-steps">{recipe.steps.map((item, index) => <li key={index}>{item[language]}</li>)}</ol>}
          </section>
        </div>
        {recipe.tips?.length > 0 && (
          <section className="recipe-tips" aria-labelledby="recipe-tips-heading">
            <h2 id="recipe-tips-heading">{labels.tips}</h2>
            <ul>{recipe.tips.map((tip) => <li key={tip.en}>{tip[language]}</li>)}</ul>
          </section>
        )}
        <p className="recipe-variation">{labels.variationNote}</p>
        <p className="recipe-allergy">{labels.allergy}</p>
        <p className="recipe-source">{labels.reference}</p>
        <a className="recipe-back" href="./cuisine.html">{labels.back} ↗</a>
        <section className="recipe-related">
          <h2>{labels.related}</h2>
          <RelatedLinks language={language} pageId="recipe" ids={["cuisine", "map", "ceremonies", "crafts"]} />
        </section>
      </article>
    </>
  );
}
