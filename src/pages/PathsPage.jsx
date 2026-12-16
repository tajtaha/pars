/**
 * Six guided learning paths with local progress, badges, and printable checklists.
 */
import React, { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import Icon from "../components/Icon.jsx";
import { learningPaths } from "../data/learningPaths.js";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import {
  badgeFor,
  countDone,
  countSteps,
  isStepDone,
  pathDoneCount,
  readProgress,
  resetProgress,
  toggleStep
} from "../data/learningProgress.js";
import "../../css/paths.css";

const text = {
  fa: {
    title: "مسیرهای یادگیری",
    intro: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} مسیر کوتاه، از دیدن و شنیدن تا انجام دادن. هر مسیر به یک تمرین پایانی می‌رسد که می‌توانی خودت پاسخش را بگویی.`,
    progressTitle: "پیشرفت تو",
    progressNote: "این نوار فقط در همین مرورگر ذخیره می‌شود؛ حساب کاربری و ارسال داده‌ای وجود ندارد.",
    steps: "گام",
    open: "گشودن",
    done: "انجام شد",
    mark: "این گام را انجام دادم",
    check: "تمرین پایانی",
    reset: "پاک کردن پیشرفت",
    confirmReset: "مطمئنی؟ پاک کن",
    cancel: "بی‌خیال",
    methodTitle: "چرا این مسیرها این‌گونه چیده شده‌اند؟",
    method: [
      ["از زمینه به ابزار", "هر مسیر با یک صفحهٔ خواندنی آغاز می‌شود و بعد به ابزار تعاملی می‌رسد؛ پس ابزار بدون زمینه نمی‌ماند."],
      ["انجام دادن، نه فقط دیدن", "هر گام یک کار مشخص دارد: نوشتن نام، چیدن هفت‌سین، شنیدن یک ضبط یا خواندن یک بیت."],
      ["سنجش با تمرین", "تمرین پایانی هر مسیر را می‌توانی بدون ثبت‌نام و بدون فرستادن پاسخ انجام دهی."],
      ["همه‌چیز دارای منبع", "صفحه‌های این مسیرها منبع تصویر، صدا یا متن خود را نشان می‌دهند؛ برای پژوهش جدی همان منبع را باز کن."]
    ],
    audience: "برای",
    time: "زمان",
    stepsDone: (a, b) => `${new Intl.NumberFormat("fa-IR").format(a)} از ${new Intl.NumberFormat("fa-IR").format(b)} گام`,
    allDone: "همهٔ گام‌ها انجام شده‌اند. آفرین!",
    teacherTitle: "برای آموزگاران و خانواده‌ها",
    teacher: "هر مسیر بدون ثبت‌نام، بدون اینترنت برای محتوای اصلی (به‌جز نقشه)، و قابل چاپ است. می‌توانید پیشرفت را روی یک دستگاه کلاسی نگه دارید یا برگهٔ چاپی را به دانش‌آموز بدهید.",
    relatedTitle: "ادامهٔ کار",
    printHint: "برای برگهٔ کلاسی، از دکمهٔ چاپ بالای صفحه استفاده کنید.",
    of: "از"
  },
  en: {
    title: "Learning Paths",
    intro: (count) => `${count} short paths, from looking and listening to doing. Each one ends with a check you can answer yourself.`,
    progressTitle: "Your progress",
    progressNote: "This bar is stored in this browser only; there is no account and no data is sent.",
    steps: "Step",
    open: "Open",
    done: "Done",
    mark: "I completed this step",
    check: "Final check",
    reset: "Reset progress",
    confirmReset: "Sure? Reset",
    cancel: "Cancel",
    methodTitle: "Why the paths are arranged this way",
    method: [
      ["Context before tool", "Each path starts with a reading page and then reaches an interactive tool, so the tool never floats without context."],
      ["Doing, not only watching", "Every step has a concrete act: write a name, arrange a Haft-Sin, listen to a recording, or read a couplet."],
      ["A check, not a test", "Each path ends with something you can answer without signing up or sending an answer anywhere."],
      ["Everything sourced", "The pages in these paths show the source of each image, recording, or text; open that source for serious research."]
    ],
    audience: "For",
    time: "Time",
    stepsDone: (a, b) => `${a} of ${b} steps`,
    allDone: "Every step is done. Nicely travelled.",
    teacherTitle: "For teachers and families",
    teacher: "Every path needs no account, prints cleanly, and works without a network except for the map. Keep progress on one classroom device or hand the learner a printed sheet.",
    relatedTitle: "Keep going",
    printHint: "For a classroom sheet, use the print button in the header.",
    of: "of"
  }
};

export default function PathsPage({ language }) {
  const t = text[language];
  const isEnglish = language === "en";
  const [progress, setProgress] = useState(() => readProgress());
  const [confirming, setConfirming] = useState(false);
  const total = useMemo(() => countSteps(learningPaths), []);
  const done = useMemo(() => countDone(progress, learningPaths), [progress]);
  const percent = total ? Math.round((done / total) * 100) : 0;
  const badge = badgeFor(done, total, language);
  const pageById = useMemo(() => new Map(pages.map((page) => [page.id, page])), []);

  // The page renders after the browser has already handled the URL fragment, so
  // a link such as paths.html#hafez-voice needs a manual scroll once the cards exist.
  useEffect(() => {
    function revealHash() {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.classList.add("is-flash");
      target.scrollIntoView({ block: "start" });
      window.setTimeout(() => target.classList.remove("is-flash"), 1800);
    }
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, []);

  function onToggle(pathId, pageId, checked) {
    setProgress(toggleStep(pathId, pageId, checked));
  }

  function onReset() {
    setProgress(resetProgress());
    setConfirming(false);
  }

  return (
    <>
      <PageHero language={language} pageId="paths" title={t.title} description={t.intro(learningPaths.length)} />
      <div className="paths-main">
        <section className="paths-progress" aria-labelledby="paths-progress-title">
          <div className="paths-progress-head">
            <div>
              <p className="section-kicker">{isEnglish ? "Local progress" : "پیشرفت محلی"}</p>
              <h2 id="paths-progress-title">{t.progressTitle}</h2>
            </div>
            <p className="paths-badge">{badge}</p>
          </div>
          <div className="paths-meter" role="progressbar" aria-label={t.progressTitle} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={t.stepsDone(done, total)}>
            <span style={{ width: `${percent}%` }} />
          </div>
          <div className="paths-progress-meta">
            <span>{t.stepsDone(done, total)}</span>
            <span aria-hidden="true">·</span>
            <span>{language === "fa" ? new Intl.NumberFormat("fa-IR").format(percent) : percent}%</span>
            <button type="button" className="paths-reset" onClick={() => (confirming ? onReset() : setConfirming(true))}>
              {confirming ? t.confirmReset : t.reset}
            </button>
            {confirming && (
              <button type="button" className="paths-reset paths-cancel" onClick={() => setConfirming(false)}>{t.cancel}</button>
            )}
          </div>
          <p className="paths-note">{t.progressNote} {t.printHint}</p>
        </section>

        <div className="paths-grid">
          {learningPaths.map((path) => {
            const pathDone = pathDoneCount(progress, path);
            const complete = pathDone === path.steps.length;
            return (
              <article className={`path-card${complete ? " is-complete" : ""}`} id={path.id} key={path.id}>
                <div className="path-card-head">
                  <h2>{path.title[language]}</h2>
                  <span className="path-count" aria-hidden="true">{pathDone}/{path.steps.length}</span>
                </div>
                <p className="path-meta">
                  <span>{t.audience}: {path.audience[language]}</span>
                  <span>{t.time}: {path.time[language]}</span>
                </p>
                <p className="path-goal">{path.goal[language]}</p>
                <ol className="path-steps">
                  {path.steps.map((pageId, index) => {
                    const page = pageById.get(pageId);
                    if (!page) return null;
                    const checked = isStepDone(progress, path.id, pageId);
                    return (
                      <li key={pageId} className={checked ? "is-done" : ""}>
                        <input
                          type="checkbox"
                          id={`${path.id}-${pageId}`}
                          checked={checked}
                          onChange={(event) => onToggle(path.id, pageId, event.target.checked)}
                        />
                        <label htmlFor={`${path.id}-${pageId}`}>
                          <span className="path-step-number" aria-hidden="true">{isEnglish ? index + 1 : new Intl.NumberFormat("fa-IR").format(index + 1)}</span>
                          <span className="path-step-title">{pageTitle(page, language)}</span>
                          <span className="path-step-hint">{checked ? t.done : (isEnglish ? page.descEn : page.descFa)}</span>
                        </label>
                        <a className="path-open" href={pageHref(page, "paths")} aria-label={`${t.open}: ${pageTitle(page, language)}`}>
                          <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={16} />
                        </a>
                      </li>
                    );
                  })}
                </ol>
                <p className="path-check"><strong>{t.check}:</strong> {path.check[language]}</p>
              </article>
            );
          })}
        </div>

        <section className="paths-method" aria-labelledby="paths-method-title">
          <h2 id="paths-method-title">{t.methodTitle}</h2>
          <div className="paths-method-grid">
            {t.method.map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="paths-teacher">
            <h3>{t.teacherTitle}</h3>
            <p>{t.teacher}</p>
          </div>
        </section>

        <section className="paths-related" aria-labelledby="paths-related-title">
          <h2 id="paths-related-title">{t.relatedTitle}</h2>
          <RelatedLinks language={language} pageId="paths" ids={["alphabet", "quiz", "guide", "downloads", "faq"]} />
        </section>
      </div>
    </>
  );
}
