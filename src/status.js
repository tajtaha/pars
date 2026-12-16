/**
 * A tiny event bus for site-wide status messages.
 *
 * Pages announce a message with `announceStatus`; AppStatus renders it in the
 * same fixed stack as the offline/install/update chips. This keeps unexpected
 * errors and "saved" confirmations out of the page flow, so they are visible on
 * every page and readable by screen readers without moving focus.
 */

export const STATUS_EVENT = "irannegasht:status";

let counter = 0;

export function announceStatus({ tone = "info", fa = "", en = "", timeout = 6000 } = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(STATUS_EVENT, {
      detail: { id: ++counter, tone, fa, en, timeout }
    })
  );
}

/** Bilingual copy for the failures users are most likely to meet. */
export const errorNotices = {
  unexpected: {
    fa: "خطای پیش‌بینی‌نشده‌ای رخ داد. صفحه را دوباره باز کنید؛ اگر تکرار شد به ما ایمیل بزنید.",
    en: "Something unexpected went wrong. Reload the page, and email us if it happens again."
  },
  storage: {
    fa: "این مرورگر اجازهٔ ذخیره‌سازی نمی‌دهد. تغییرها فقط تا بستن صفحه می‌مانند.",
    en: "This browser is blocking local storage. Changes last only until you close the page."
  },
  network: {
    fa: "اتصال به سرور برقرار نشد. پیام شما ارسال نشد؛ دوباره تلاش کنید یا از ایمیل استفاده کنید.",
    en: "The server could not be reached. Your message was not sent; try again or use email."
  }
};
