
"use client";

import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";

const PIXEL_ID = "29257840730493895";

export default function CookieConsent() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("walesson-cookie-consent");

    if (saved === "accepted" || saved === "rejected") {
      setConsent(saved);
    }
  }, []);

  useEffect(() => {
    if (consent !== "accepted") return;

    if (window.fbq) return;

    const fbq = function () {
      fbq.callMethod
        ? fbq.callMethod.apply(fbq, arguments)
        : fbq.queue.push(arguments);
    };

    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);

    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }, [consent]);

  function chooseConsent(choice) {
    localStorage.setItem("walesson-cookie-consent", choice);
    setConsent(choice);
  }

  if (consent !== null) return null;

  return (
    <aside className={styles.banner} role="dialog" aria-label="Preferências de cookies">
      <div className={styles.content}>
        <strong>Sua privacidade importa</strong>
        <p>
          Utilizamos cookies para melhorar sua experiência e, mediante sua
          autorização, medir resultados de campanhas e publicidade.
          Você pode aceitar ou recusar esse rastreamento.
        </p>
        <div className={styles.actions}>
          <button onClick={() => chooseConsent("accepted")}>
            Aceitar
          </button>
          <button onClick={() => chooseConsent("rejected")}>
            Recusar
          </button>
        </div>
      </div>
    </aside>
  );
}
