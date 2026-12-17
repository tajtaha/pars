/**
 * Optional local profile: PBKDF2 passphrase, update-note preference, data export/deletion, and local statistics.
 */
import React, { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import SiteStats from "../components/SiteStats.jsx";
import Icon from "../components/Icon.jsx";
import {
  createProfile,
  deleteLocalProfile,
  exportLocalData,
  isSignedIn,
  readProfile,
  setSubscription,
  signIn,
  signOut,
  updateProfile
} from "../data/localProfile.js";
import "../../css/community.css";
import { EMAIL_MAX, NAME_MAX, validateEmail, validateName } from "../lib/validation.js";
import { isApiConfigured, subscribeEmail } from "../lib/api.js";

const labels = {
  fa: {
    title: "ایران نگاشت من",
    intro: "نمایهٔ اختیاری محلی، تنظیم رنگ، عضویت در یادداشت‌های به‌روزرسانی و آمار بازدید همین دستگاه.",
    createTab: "ساخت نمایه",
    signInTab: "ورود",
    createTitle: "ساخت نمایهٔ محلی",
    createNote: "این نمایه فقط در همین مرورگر ذخیره می‌شود و به هیچ سروری فرستاده نمی‌شود. گذرواژه با نمک و PBKDF2-SHA-256 (۶۰۰٬۰۰۰ دور) در همین دستگاه درهم‌سازی می‌شود.",
    signInTitle: "ورود به نمایهٔ محلی",
    signInNote: "گذرواژه را وارد کن تا نمایهٔ روی این دستگاه باز شود.",
    noProfile: "هنوز نمایه‌ای روی این دستگاه ساخته نشده است. برای شروع، نمایه بساز.",
    name: "نام نمایشی",
    email: "ایمیل (اختیاری)",
    passphrase: "گذرواژه (دست‌کم ۶ نویسه)",
    subscribed: "یادداشت‌های به‌روزرسانی را در این دستگاه نشان بده",
    create: "ساخت نمایه",
    signIn: "ورود",
    creating: "در حال ساخت…",
    signingIn: "در حال ورود…",
    signedInAs: (name) => `وارد شده‌ای به‌عنوان ${name}`,
    signedInNote: "این ورود فقط برای همین نشست مرورگر است و به سرور وصل نیست.",
    account: "نمایهٔ تو",
    save: "ذخیرهٔ تغییرها",
    saved: "تغییرها ذخیره شد.",
    created: "نمایه ساخته شد. به ایران نگاشت من خوش آمدی.",
    signedIn: "وارد شدی.",
    signedOut: "از نمایه خارج شدی. داده‌ها روی دستگاه ماندند.",
    signOut: "خروج",
    subscription: "یادداشت‌های به‌روزرسانی",
    subscriptionOn: "در این دستگاه مشترک یادداشت‌های به‌روزرسانی هستی.",
    subscriptionOff: "در این دستگاه مشترک یادداشت‌های به‌روزرسانی نیستی.",
    subscribe: "عضویت",
    unsubscribe: "لغو عضویت",
    subscriptionNote: "این کلید فقط یک تنظیم محلی در همین دستگاه است؛ ایران نگاشت سرور ایمیل خودکار ندارد. برای دریافت ایمیل، از پیوند «درخواست عضویت با ایمیل» استفاده کن یا خوراک RSS را دنبال کن.",
    serverSubscribeTitle: "ثبت درخواست عضویت در سرور",
    serverSubscribeNote: "اگر ایمیلت را در این فرم ثبت کنی، فقط ایمیل، زبان رابط و زمان درخواست با وضعیت «در انتظار تأیید» در پایگاه‌دادهٔ سرور ذخیره می‌شود. ایران نگاشت هنوز سرویس ارسال ایمیل خودکار ندارد؛ برای تأیید، لغو یا حذف درخواست با ایمیل پروژه تماس بگیر.",
    serverSubscribe: "ثبت درخواست عضویت",
    serverSubscribing: "در حال ثبت…",
    serverPending: "درخواست عضویت ثبت شد و در انتظار تأیید است.",
    serverDuplicate: "این ایمیل از پیش در فهرست درخواست‌های عضویت ثبت شده است.",
    serverInvalid: "نشانی ایمیل معتبر نیست؛ نمونه: name@example.com",
    serverRate: "درخواست‌های پیاپی زیاد بود. کمی بعد دوباره تلاش کن.",
    serverOffline: "ارتباط با سرور برقرار نشد. دوباره تلاش کن یا درخواست را با ایمیل بفرست.",
    serverError: "ثبت درخواست ممکن نشد. کمی بعد دوباره تلاش کن یا با ایمیل پیام بده.",
    serverMailto: "ارسال درخواست با ایمیل",
    emailSubscribe: "درخواست عضویت با ایمیل",
    emailUnsubscribe: "درخواست لغو عضویت با ایمیل",
    rss: "دنبال‌کردن با RSS",
    data: "داده‌های من",
    export: "بارگیری داده‌های محلی (JSON)",
    exportNote: "نام، ایمیل، وضعیت عضویت و بازخوردهای محلی را در یک پروندهٔ JSON برمی‌گرداند.",
    delete: "حذف نمایه و داده‌های محلی",
    deleteNote: "نمایه، عضویت، بازخوردها و آمار بازدید این دستگاه پاک می‌شوند. زبان و پوسته می‌مانند.",
    deleteConfirm: "مطمئنی؟ این کار برگشت‌پذیر نیست.",
    confirmDelete: "بله، پاک کن",
    cancel: "انصراف",
    deleted: "نمایه و داده‌های محلی پاک شدند.",
    privacy: "حریم خصوصی",
    privacyText: "نمایه، گذرواژهٔ درهم‌سازی‌شده، عضویت، بازخورد و آمار بازدید فقط در فضای ذخیره‌سازی همین مرورگر می‌مانند. جزئیاتی که خودت در فرم تماس یا فرم عضویت سرور بفرستی در پایگاه‌دادهٔ سرور پروژه ذخیره می‌شوند. با پاک‌کردن داده‌های سایت در مرورگر یا دکمهٔ بالا، داده‌های محلی حذف می‌شوند.",
    privacyLink: "جزئیات حریم خصوصی",
    status: "وضعیت",
    errors: {
      "name-required": "نام نمایشی باید دست‌کم دو نویسه باشد.",
      "name-short": "نام نمایشی باید دست‌کم دو نویسه باشد.",
      "name-long": "نام نمایشی حداکثر ۸۰ نویسه باشد.",
      "email-required": "نشانی ایمیل را بنویسید.",
      "email-invalid": "نشانی ایمیل معتبر نیست؛ نمونه: name@example.com",
      "email-long": "نشانی ایمیل بیش از حد بلند است.",
      "passphrase-required": "گذرواژه را بنویسید.",
      "passphrase-too-short": "گذرواژه باید دست‌کم شش نویسه باشد.",
      "profile-exists": "روی این دستگاه نمایه‌ای وجود دارد؛ از ورود استفاده کن.",
      "profile-missing": "نمایه‌ای روی این دستگاه پیدا نشد.",
      "invalid-credentials": "گذرواژه درست نیست.",
      "secure-context-required": "مرورگر برای درهم‌سازی گذرواژه به اتصال امن (HTTPS یا localhost) نیاز دارد.",
      "unknown": "انجام این کار ممکن نشد. دوباره تلاش کن."
    }
  },
  en: {
    title: "My Iran Negasht",
    intro: "An optional local profile, accent preference, update-notes subscription, and this device's visit statistics.",
    createTab: "Create profile",
    signInTab: "Sign in",
    createTitle: "Create a local profile",
    createNote: "This profile is stored in this browser only and is never sent to a server. The passphrase is salted and hashed with PBKDF2-SHA-256 (600,000 iterations) on this device.",
    signInTitle: "Sign in to your local profile",
    signInNote: "Enter the passphrase to open the profile stored on this device.",
    noProfile: "No profile exists on this device yet. Create one to begin.",
    name: "Display name",
    email: "Email (optional)",
    passphrase: "Passphrase (at least 6 characters)",
    subscribed: "Show update notes on this device",
    create: "Create profile",
    signIn: "Sign in",
    creating: "Creating…",
    signingIn: "Signing in…",
    signedInAs: (name) => `Signed in as ${name}`,
    signedInNote: "This sign-in lasts for this browser session only and is not connected to a server.",
    account: "Your profile",
    save: "Save changes",
    saved: "Changes saved.",
    created: "Profile created. Welcome to My Iran Negasht.",
    signedIn: "Signed in.",
    signedOut: "Signed out. Your data stayed on this device.",
    signOut: "Sign out",
    subscription: "Update notes",
    subscriptionOn: "You are subscribed to update notes on this device.",
    subscriptionOff: "You are not subscribed to update notes on this device.",
    subscribe: "Subscribe",
    unsubscribe: "Unsubscribe",
    subscriptionNote: "This switch is only a local setting on this device; Iran Negasht has no automated email service. To receive email, use the email subscription request link or follow the RSS feed.",
    serverSubscribeTitle: "Request an email subscription on the server",
    serverSubscribeNote: "If you submit your email here, only the email, interface language, and request time are stored in the project server database with the status “pending”. Iran Negasht does not have an automated email service yet; contact the project by email to confirm, cancel, or remove a request.",
    serverSubscribe: "Submit subscription request",
    serverSubscribing: "Submitting…",
    serverPending: "Subscription request recorded and awaiting confirmation.",
    serverDuplicate: "That email is already on the subscription request list.",
    serverInvalid: "That email address is not valid. Example: name@example.com",
    serverRate: "Too many requests in a row. Please try again a little later.",
    serverOffline: "Could not reach the server. Try again or send the request by email.",
    serverError: "The request could not be recorded. Try again later or contact the project by email.",
    serverMailto: "Send the request by email",
    emailSubscribe: "Request email subscription",
    emailUnsubscribe: "Request email unsubscribe",
    rss: "Follow with RSS",
    data: "My data",
    export: "Download local data (JSON)",
    exportNote: "Returns your name, email, subscription state, and local feedback in a JSON file.",
    delete: "Delete profile and local data",
    deleteNote: "The profile, subscription, feedback, and visit statistics on this device are removed. Language and theme stay.",
    deleteConfirm: "Are you sure? This cannot be undone.",
    confirmDelete: "Yes, delete",
    cancel: "Cancel",
    deleted: "Profile and local data deleted.",
    privacy: "Privacy",
    privacyText: "The profile, hashed passphrase, subscription, feedback, and visit statistics stay in this browser's storage. Details you explicitly submit in the server contact or subscription forms are stored in the project server database. Clearing this site's browser data or using the button above removes local data.",
    privacyLink: "Privacy details",
    status: "Status",
    errors: {
      "name-required": "The display name must be at least two characters.",
      "name-short": "The display name must be at least two characters.",
      "name-long": "Keep the display name under 80 characters.",
      "email-required": "Enter your email address.",
      "email-invalid": "That email address is not valid. Example: name@example.com",
      "email-long": "That email address is too long.",
      "passphrase-required": "Enter your passphrase.",
      "passphrase-too-short": "The passphrase must be at least six characters.",
      "profile-exists": "A profile already exists on this device; use sign in.",
      "profile-missing": "No profile was found on this device.",
      "invalid-credentials": "That passphrase is not correct.",
      "secure-context-required": "Your browser needs a secure connection (HTTPS or localhost) to hash the passphrase.",
      "unknown": "That action could not be completed. Please try again."
    }
  }
};

function errorLabel(text, error) {
  return text.errors[error?.message] || text.errors.unknown;
}

export default function AccountPage({ language }) {
  const text = labels[language];
  const apiReady = isApiConfigured();
  const [profile, setProfile] = useState(null);
  const [signedIn, setSignedIn] = useState(false);
  const [mode, setMode] = useState("create");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [statsKey, setStatsKey] = useState(0);
  const [serverEmail, setServerEmail] = useState("");
  const [subscribeBusy, setSubscribeBusy] = useState(false);
  const [subscribeMessage, setSubscribeMessage] = useState("");
  const [subscribeError, setSubscribeError] = useState("");
  const [subscribeFieldError, setSubscribeFieldError] = useState(null);

  useEffect(() => {
    const stored = readProfile();
    setProfile(stored);
    setSignedIn(isSignedIn());
    if (stored) {
      setMode("signin");
      setName(stored.name);
      setEmail(stored.email || "");
      setSubscribed(Boolean(stored.subscribed));
      setServerEmail(stored.email || "");
    }
  }, []);

  const fieldIds = { name: "account-name", email: "account-email", passphrase: "account-pass" };

  function clearFieldError(field) {
    setFieldErrors((previous) => (previous[field] ? { ...previous, [field]: null } : previous));
  }

  /**
   * Checks the visible profile form with the shared rules. Returns the first
   * invalid field so the caller can move focus to it, or null when all is well.
   */
  function validateAccountFields({ checkPassphrase = false } = {}) {
    const next = {
      name: validateName(name),
      email: validateEmail(email, { required: false }),
      passphrase: checkPassphrase
        ? (!passphrase ? "passphrase-required" : passphrase.length < 6 ? "passphrase-too-short" : null)
        : null
    };
    setFieldErrors(next);
    const first = Object.keys(next).find((field) => next[field]);
    if (first) document.getElementById(fieldIds[first])?.focus();
    return first;
  }

  function validatePassphrase() {
    const code = !passphrase ? "passphrase-required" : passphrase.length < 6 ? "passphrase-too-short" : null;
    setFieldErrors({ passphrase: code });
    if (code) {
      document.getElementById("account-pass")?.focus();
      return false;
    }
    return true;
  }

  async function handleCreate(event) {
    event.preventDefault();
    if (validateAccountFields({ checkPassphrase: true })) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const created = await createProfile({ name, email, passphrase, subscribed });
      setProfile(created);
      setSignedIn(true);
      setPassphrase("");
      setMessage(text.created);
    } catch (caught) {
      setError(errorLabel(text, caught));
    } finally {
      setBusy(false);
    }
  }

  async function handleSignIn(event) {
    event.preventDefault();
    if (!profile) {
      setError(text.noProfile);
      return;
    }
    if (!validatePassphrase()) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const ok = await signIn(passphrase);
      if (!ok) {
        setError(text.errors["invalid-credentials"]);
        return;
      }
      setSignedIn(true);
      setPassphrase("");
      setMessage(text.signedIn);
    } catch (caught) {
      setError(errorLabel(text, caught));
    } finally {
      setBusy(false);
    }
  }

  function saveProfile(event) {
    event.preventDefault();
    if (validateAccountFields()) return;
    setError("");
    try {
      const updated = updateProfile({ name, email });
      setProfile(updated);
      setMessage(text.saved);
    } catch (caught) {
      setError(errorLabel(text, caught));
    }
  }

  function toggleSubscription() {
    const next = setSubscription(!profile.subscribed);
    setProfile(next);
    setSubscribed(Boolean(next?.subscribed));
    setMessage(next?.subscribed ? text.subscriptionOn : text.subscriptionOff);
  }

  function handleSignOut() {
    signOut();
    setSignedIn(false);
    setMode("signin");
    setPassphrase("");
    setMessage(text.signedOut);
  }

  function handleDelete() {
    deleteLocalProfile();
    setProfile(null);
    setSignedIn(false);
    setConfirmDelete(false);
    setMode("create");
    setName("");
    setEmail("");
    setSubscribed(false);
    setMessage(text.deleted);
    setStatsKey((current) => current + 1);
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(exportLocalData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "irannegasht-local-data.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function handleServerSubscribe(event) {
    event.preventDefault();
    const code = validateEmail(serverEmail);
    if (code) {
      setSubscribeFieldError(code);
      setSubscribeMessage("");
      setSubscribeError("");
      document.getElementById("account-subscribe-email")?.focus();
      return;
    }
    setSubscribeFieldError(null);
    setSubscribeBusy(true);
    setSubscribeError("");
    setSubscribeMessage("");
    try {
      await subscribeEmail({ email: serverEmail, locale: language });
      setSubscribeMessage(text.serverPending);
      setServerEmail("");
    } catch (caught) {
      if (caught?.fields?.email) {
        setSubscribeFieldError(caught.fields.email);
      } else if (caught?.code === "invalid") {
        setSubscribeFieldError("email-invalid");
      } else if (caught?.code === "duplicate") {
        setSubscribeError(text.serverDuplicate);
      } else if (caught?.code === "rate-limited") {
        setSubscribeError(text.serverRate);
      } else if (caught?.code === "offline" || caught?.code === "timeout") {
        setSubscribeError(text.serverOffline);
      } else {
        setSubscribeError(text.serverError);
      }
    } finally {
      setSubscribeBusy(false);
    }
  }

  const mailSubject = {
    fa: "درخواست عضویت در یادداشت‌های ایران نگاشت",
    en: "Iran Negasht update notes request"
  };
  const mailBody = {
    fa: "سلام، می‌خواهم یادداشت‌های به‌روزرسانی ایران نگاشت را با ایمیل دریافت کنم.",
    en: "Hello, I would like to receive Iran Negasht update notes by email."
  };
  const unsubSubject = {
    fa: "درخواست لغو عضویت از یادداشت‌های ایران نگاشت",
    en: "Iran Negasht update notes unsubscribe request"
  };
  const unsubBody = {
    fa: "سلام، لطفاً عضویت من در یادداشت‌های به‌روزرسانی ایران نگاشت را لغو کنید.",
    en: "Hello, please unsubscribe me from Iran Negasht update notes."
  };
  const mailto = (subject, body) => `mailto:tajprogram710@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <PageHero language={language} pageId="account" title={text.title} description={text.intro} />
      <section className="page-main account-main">
        <div className="account-grid">
          <section className="page-card account-card" aria-labelledby="account-card-title">
            {!profile && (
              <>
                <div className="account-tabs" role="group" aria-label={language === "en" ? "Profile mode" : "حالت نمایه"}>
                  <button type="button" className={mode === "create" ? "is-active" : ""} aria-pressed={mode === "create"} onClick={() => { setMode("create"); setError(""); }}>{text.createTab}</button>
                  <button type="button" className={mode === "signin" ? "is-active" : ""} aria-pressed={mode === "signin"} onClick={() => { setMode("signin"); setError(""); }}>{text.signInTab}</button>
                </div>
                {mode === "signin" ? (
                  <>
                    <h2 id="account-card-title">{text.signInTitle}</h2>
                    <p>{text.noProfile}</p>
                  </>
                ) : (
                  <>
                    <h2 id="account-card-title">{text.createTitle}</h2>
                    <p>{text.createNote}</p>
                    <form className="account-form" noValidate onSubmit={handleCreate}>
                      <label htmlFor="account-name">
                        {text.name}
                        <input
                          id="account-name"
                          value={name}
                          onChange={(event) => { setName(event.target.value); clearFieldError("name"); }}
                          autoComplete="nickname"
                          required
                          maxLength={NAME_MAX}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? "account-name-error" : undefined}
                        />
                        {fieldErrors.name ? <span className="field-error" id="account-name-error" role="alert">{text.errors[fieldErrors.name]}</span> : null}
                      </label>
                      <label htmlFor="account-email">
                        {text.email}
                        <input
                          id="account-email"
                          type="email"
                          value={email}
                          onChange={(event) => { setEmail(event.target.value); clearFieldError("email"); }}
                          autoComplete="email"
                          maxLength={EMAIL_MAX}
                          aria-invalid={Boolean(fieldErrors.email)}
                          aria-describedby={fieldErrors.email ? "account-email-error" : undefined}
                        />
                        {fieldErrors.email ? <span className="field-error" id="account-email-error" role="alert">{text.errors[fieldErrors.email]}</span> : null}
                      </label>
                      <label htmlFor="account-pass">
                        {text.passphrase}
                        <input
                          id="account-pass"
                          type="password"
                          value={passphrase}
                          onChange={(event) => { setPassphrase(event.target.value); clearFieldError("passphrase"); }}
                          autoComplete="new-password"
                          required
                          minLength={6}
                          aria-invalid={Boolean(fieldErrors.passphrase)}
                          aria-describedby={fieldErrors.passphrase ? "account-pass-error" : undefined}
                        />
                        {fieldErrors.passphrase ? <span className="field-error" id="account-pass-error" role="alert">{text.errors[fieldErrors.passphrase]}</span> : null}
                      </label>
                      <label className="account-check"><input type="checkbox" checked={subscribed} onChange={(event) => setSubscribed(event.target.checked)} />{text.subscribed}</label>
                      <button className="button button-gold" type="submit" disabled={busy}>{busy ? text.creating : text.create}</button>
                    </form>
                  </>
                )}
              </>
            )}

            {profile && !signedIn && (
              <>
                <h2 id="account-card-title">{text.signInTitle}</h2>
                <p>{text.signedInAs(profile.name)}</p>
                <p>{text.signInNote}</p>
                <form className="account-form" noValidate onSubmit={handleSignIn}>
                  <label htmlFor="account-pass">
                    {text.passphrase}
                    <input
                      id="account-pass"
                      type="password"
                      value={passphrase}
                      onChange={(event) => { setPassphrase(event.target.value); clearFieldError("passphrase"); }}
                      autoComplete="current-password"
                      required
                      minLength={6}
                      aria-invalid={Boolean(fieldErrors.passphrase)}
                      aria-describedby={fieldErrors.passphrase ? "account-pass-error" : undefined}
                    />
                    {fieldErrors.passphrase ? <span className="field-error" id="account-pass-error" role="alert">{text.errors[fieldErrors.passphrase]}</span> : null}
                  </label>
                  <button className="button button-gold" type="submit" disabled={busy}>{busy ? text.signingIn : text.signIn}</button>
                </form>
                <div className="account-reset">
                  {!confirmDelete ? (
                    <button className="button button-outline account-danger" type="button" onClick={() => setConfirmDelete(true)}>{text.delete}</button>
                  ) : (
                    <div className="account-confirm" role="alert">
                      <p>{text.deleteConfirm}</p>
                      <button className="button account-danger" type="button" onClick={handleDelete}>{text.confirmDelete}</button>
                      <button className="button button-outline" type="button" onClick={() => setConfirmDelete(false)}>{text.cancel}</button>
                    </div>
                  )}
                </div>
              </>
            )}

            {profile && signedIn && (
              <>
                <h2 id="account-card-title">{text.account}</h2>
                <p><strong>{text.signedInAs(profile.name)}</strong></p>
                <p>{text.signedInNote}</p>
                <form className="account-form" noValidate onSubmit={saveProfile}>
                  <label htmlFor="account-name">
                    {text.name}
                    <input
                      id="account-name"
                      value={name}
                      onChange={(event) => { setName(event.target.value); clearFieldError("name"); }}
                      autoComplete="nickname"
                      required
                      maxLength={NAME_MAX}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "account-name-error" : undefined}
                    />
                    {fieldErrors.name ? <span className="field-error" id="account-name-error" role="alert">{text.errors[fieldErrors.name]}</span> : null}
                  </label>
                  <label htmlFor="account-email">
                    {text.email}
                    <input
                      id="account-email"
                      type="email"
                      value={email}
                      onChange={(event) => { setEmail(event.target.value); clearFieldError("email"); }}
                      autoComplete="email"
                      maxLength={EMAIL_MAX}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "account-email-error" : undefined}
                    />
                    {fieldErrors.email ? <span className="field-error" id="account-email-error" role="alert">{text.errors[fieldErrors.email]}</span> : null}
                  </label>
                  <button className="button button-gold" type="submit">{text.save}</button>
                </form>

                <div className="account-subscription">
                  <h3>{text.subscription}</h3>
                  <p>{profile.subscribed ? text.subscriptionOn : text.subscriptionOff}</p>
                  <div className="account-actions">
                    <button className="button button-outline" type="button" onClick={toggleSubscription}>
                      {profile.subscribed ? text.unsubscribe : text.subscribe}
                    </button>
                    <a href={mailto(profile.subscribed ? unsubSubject[language] : mailSubject[language], profile.subscribed ? unsubBody[language] : mailBody[language])}>
                      <Icon name="mail" size={15} />{profile.subscribed ? text.emailUnsubscribe : text.emailSubscribe}
                    </a>
                    <a href="../feed.xml" type="application/rss+xml"><Icon name="rss" size={15} />{text.rss}</a>
                  </div>
                  {apiReady && (
                    <div className="account-server-subscription">
                      <h4>{text.serverSubscribeTitle}</h4>
                      <p>{text.serverSubscribeNote}</p>
                      <form className="account-form" noValidate onSubmit={handleServerSubscribe}>
                        <label htmlFor="account-subscribe-email">
                          {text.email}
                          <input
                            id="account-subscribe-email"
                            type="email"
                            value={serverEmail}
                            onChange={(event) => {
                              setServerEmail(event.target.value);
                              if (subscribeFieldError) setSubscribeFieldError(null);
                            }}
                            autoComplete="email"
                            required
                            maxLength={EMAIL_MAX}
                            aria-invalid={Boolean(subscribeFieldError)}
                            aria-describedby={subscribeFieldError ? "account-subscribe-email-error" : undefined}
                          />
                          {subscribeFieldError ? (
                            <span className="field-error" id="account-subscribe-email-error" role="alert">
                              {text.errors[subscribeFieldError] || text.serverInvalid}
                            </span>
                          ) : null}
                        </label>
                        <div className="account-actions">
                          <button className="button button-gold" type="submit" disabled={subscribeBusy}>
                            {subscribeBusy ? text.serverSubscribing : text.serverSubscribe}
                          </button>
                          <a href={mailto(mailSubject[language], mailBody[language])}>
                            <Icon name="mail" size={15} />{text.serverMailto}
                          </a>
                        </div>
                      </form>
                      {(subscribeMessage || subscribeError) && (
                        <p className={`account-status${subscribeError ? " is-error" : ""}`} role="status" aria-live="polite">
                          {subscribeError || subscribeMessage}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="account-data">
                  <h3>{text.data}</h3>
                  <p>{text.exportNote}</p>
                  <div className="account-actions">
                    <button className="button button-outline" type="button" onClick={handleExport}><Icon name="download" size={16} />{text.export}</button>
                    <button className="button button-outline" type="button" onClick={handleSignOut}>{text.signOut}</button>
                  </div>
                  <p>{text.deleteNote}</p>
                  {!confirmDelete ? (
                    <button className="button button-outline account-danger" type="button" onClick={() => setConfirmDelete(true)}>{text.delete}</button>
                  ) : (
                    <div className="account-confirm" role="alert">
                      <p>{text.deleteConfirm}</p>
                      <button className="button account-danger" type="button" onClick={handleDelete}>{text.confirmDelete}</button>
                      <button className="button button-outline" type="button" onClick={() => setConfirmDelete(false)}>{text.cancel}</button>
                    </div>
                  )}
                </div>
              </>
            )}

            {(message || error) && (
              <p className={`account-status${error ? " is-error" : ""}`} role="status" aria-live="polite">
                {error || message}
              </p>
            )}
          </section>

          <aside className="page-card account-aside">
            <h2>{text.privacy}</h2>
            <p>{text.privacyText}</p>
            <a className="account-privacy-link" href="./privacy.html">{text.privacyLink} ↗</a>
          </aside>
        </div>

        <SiteStats key={statsKey} language={language} showReset />
      </section>
    </>
  );
}
