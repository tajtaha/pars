import React from "react";

/**
 * Catches errors thrown while rendering a page or its lazy-loaded chunk.
 * Without this, a single bad record or a failed dynamic import leaves a blank
 * screen. The fallback is bilingual, keeps the visitor oriented, and offers a
 * reload plus a way to report the problem with useful technical context.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null, copied: false };
    this.copyDetails = this.copyDetails.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Keep the component stack in the console for debugging; the visitor sees
    // only the friendly explanation below.
    console.error("[Iran Negasht] Render error:", error, info?.componentStack);
  }

  copyDetails() {
    const detail = [
      `URL: ${window.location.href}`,
      `Time: ${new Date().toISOString()}`,
      `Error: ${this.state.error?.name || "Error"}: ${this.state.error?.message || "unknown"}`
    ].join("\n");
    const done = () => this.setState({ copied: true });
    const legacyCopy = () => {
      try {
        const area = document.createElement("textarea");
        area.value = detail;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        return ok;
      } catch {
        return false;
      }
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(detail).then(done).catch(() => {
        if (legacyCopy()) done();
        else this.setState({ copied: "failed" });
      });
    } else if (legacyCopy()) {
      done();
    } else {
      this.setState({ copied: "failed" });
    }
  }

  render() {
    const { error, copied } = this.state;
    if (!error) return this.props.children;

    const isEnglish = document.documentElement.lang === "en";
    const homeHref = window.location.pathname.includes("/pages/") ? "../" : "./";
    const mailto = `mailto:tajprogram710@gmail.com?subject=${encodeURIComponent(
      isEnglish ? "Iran Negasht error report" : "گزارش خطای ایران نگاشت"
    )}&body=${encodeURIComponent(`${window.location.href}\n${error.name}: ${error.message}`)}`;

    return (
      <main className="error-fallback" id="main-content" dir={isEnglish ? "ltr" : "rtl"}>
        <div className="error-fallback-card" role="alert">
          <p className="error-fallback-kicker">{isEnglish ? "Iran Negasht" : "ایران نگاشت"}</p>
          <h1>{isEnglish ? "This page could not load" : "این صفحه باز نشد"}</h1>
          <p>
            {isEnglish
              ? "The rest of the site is probably fine. Reload the page, or go back to the home page and try again. Nothing you saved in this browser has been deleted."
              : "احتمالاً بقیهٔ سایت سالم است. صفحه را دوباره باز کنید یا به خانه برگردید و دوباره تلاش کنید. چیزهایی که در این مرورگر ذخیره کرده‌اید پاک نشده‌اند."}
          </p>
          <div className="error-fallback-actions">
            <button type="button" className="button button-gold" onClick={() => window.location.reload()}>
              {isEnglish ? "Reload the page" : "بازخوانی صفحه"}
            </button>
            <a className="button button-outline" href={homeHref}>{isEnglish ? "Go to the home page" : "رفتن به خانه"}</a>
          </div>
          <p className="error-fallback-help">
            {isEnglish ? "If it keeps happening:" : "اگر تکرار شد:"}{" "}
            <a href={mailto}>{isEnglish ? "email the project" : "به پروژه ایمیل بزنید"}</a>
            {" · "}
            <button type="button" className="link-button" onClick={this.copyDetails}>
              {copied === true
                ? (isEnglish ? "Details copied" : "جزئیات رونوشت شد")
                : copied === "failed"
                  ? (isEnglish ? "Copy failed — use the email link" : "رونوشت نشد؛ از پیوند ایمیل استفاده کنید")
                  : (isEnglish ? "copy technical details" : "رونوشت جزئیات فنی")}
            </button>
          </p>
        </div>
      </main>
    );
  }
}
