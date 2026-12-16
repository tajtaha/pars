/**
 * Fixed status chips for the install prompt, a ready update, offline mode, and transient site-wide notices.
 */
import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { PWA_UPDATE_EVENT, clearInstallPrompt, onInstallPrompt, readInstallPrompt } from "../pwa.js";
import { STATUS_EVENT } from "../status.js";

const DISMISS_KEY = "irannegasht-install-dismissed";

function readDismissed() {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function isStandalone() {
  return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

// Fixed, small status chips: install, update, and offline. They sit on the
// inline-start side, opposite the back-to-top button, and never cover content
// because they disappear as soon as the state changes.
export default function AppStatus({ language }) {
  const isEnglish = language === "en";
  const [offline, setOffline] = useState(() => typeof navigator !== "undefined" && navigator.onLine === false);
  const [installEvent, setInstallEvent] = useState(() => (isStandalone() ? null : readInstallPrompt()));
  const [dismissed, setDismissed] = useState(readDismissed);
  const [waitingWorker, setWaitingWorker] = useState(null);
  const [notice, setNotice] = useState(null);
  const reloadRequested = useRef(false);
  const noticeTimer = useRef(0);

  useEffect(() => {
    const onOnline = () => setOffline(false);
    const onOffline = () => setOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    const unsubscribe = onInstallPrompt((event) => setInstallEvent(event));
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const onUpdate = (event) => setWaitingWorker(event.detail?.registration?.waiting || null);
    window.addEventListener(PWA_UPDATE_EVENT, onUpdate);
    return () => window.removeEventListener(PWA_UPDATE_EVENT, onUpdate);
  }, []);

  // Transient notices ("saved", "the server could not be reached") share this
  // stack so they never cover the page content for long.
  useEffect(() => {
    const onStatus = (event) => {
      const detail = event.detail || {};
      window.clearTimeout(noticeTimer.current);
      setNotice(detail);
      if (detail.timeout !== 0) {
        noticeTimer.current = window.setTimeout(() => setNotice(null), detail.timeout || 6000);
      }
    };
    window.addEventListener(STATUS_EVENT, onStatus);
    return () => {
      window.removeEventListener(STATUS_EVENT, onStatus);
      window.clearTimeout(noticeTimer.current);
    };
  }, []);

  function dismissNotice() {
    window.clearTimeout(noticeTimer.current);
    setNotice(null);
  }

  useEffect(() => {
    const container = navigator.serviceWorker;
    if (!container) return undefined;
    const onControllerChange = () => {
      if (reloadRequested.current) window.location.reload();
    };
    container.addEventListener("controllerchange", onControllerChange);
    return () => container.removeEventListener("controllerchange", onControllerChange);
  }, []);

  function dismissInstall() {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // The chip simply reappears next visit if storage is unavailable.
    }
  }

  function install() {
    if (!installEvent) return;
    installEvent.prompt();
    installEvent.userChoice
      .then((choice) => {
        if (choice?.outcome === "accepted") dismissInstall();
      })
      .catch(() => {})
      .finally(() => {
        clearInstallPrompt();
        setInstallEvent(null);
      });
  }

  function applyUpdate() {
    if (!waitingWorker) {
      window.location.reload();
      return;
    }
    reloadRequested.current = true;
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
    window.setTimeout(() => window.location.reload(), 1500);
  }

  const showInstall = Boolean(installEvent) && !dismissed && !isStandalone();
  if (!offline && !waitingWorker && !showInstall && !notice) return null;

  return (
    <div className="app-status">
      {notice ? (
        <div
          className={`app-status-item${notice.tone === "error" ? " is-error" : " is-notice"}`}
          role={notice.tone === "error" ? "alert" : "status"}
          aria-live={notice.tone === "error" ? "assertive" : "polite"}
        >
          <Icon name={notice.tone === "error" ? "info" : "check"} size={18} />
          <span>{isEnglish ? notice.en : notice.fa}</span>
          <button type="button" className="app-status-dismiss" onClick={dismissNotice}>
            {isEnglish ? "Dismiss" : "بستن"}
          </button>
        </div>
      ) : null}

      {offline ? (
        <p className="app-status-item is-offline" role="status">
          <Icon name="info" size={18} />
          <span>{isEnglish ? "You're offline. Pages you have opened are still available." : "آفلاین هستید. صفحه‌هایی که باز کرده‌اید در دسترس‌اند."}</span>
        </p>
      ) : null}

      {waitingWorker ? (
        <div className="app-status-item">
          <Icon name="sparkle" size={18} />
          <span aria-live="polite">{isEnglish ? "A new version is ready." : "نسخهٔ تازه‌ای آماده است."}</span>
          <button type="button" className="app-status-action" onClick={applyUpdate}>
            {isEnglish ? "Reload" : "به‌روزرسانی"}
          </button>
        </div>
      ) : null}

      {showInstall ? (
        <div className="app-status-item">
          <Icon name="download" size={18} />
          <span>{isEnglish ? "Keep Iran Negasht on this device." : "ایران نگاشت را روی این دستگاه نگه دارید."}</span>
          <button type="button" className="app-status-action" onClick={install}>
            {isEnglish ? "Install" : "نصب"}
          </button>
          <button type="button" className="app-status-dismiss" onClick={dismissInstall}>
            {isEnglish ? "Not now" : "بعداً"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
