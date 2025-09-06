import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { readStore, writeStore } from "../api/storage";
import { audit } from "../api/loggingMiddleware";

export default function RedirectHandler() {
  const { shortcode } = useParams();
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const store = readStore();
    const entry = store.urls?.[shortcode];
    if (!entry) {
      setStatus("not_found");
      audit("redirect_not_found", { shortcode });
      return;
    }
    const now = Date.now();
    if (now > entry.expiresAt) {
      setStatus("expired");
      audit("redirect_expired", { shortcode });
      return;
    }

    const click = { timestamp: now, source: document.referrer || "direct" };
    entry.clicks = (entry.clicks || 0) + 1;
    entry.clickEvents.push(click);
    store.urls[shortcode] = entry;
    writeStore(store);
    audit("redirect_success", { shortcode, click });

    window.location.replace(entry.original);
  }, [shortcode]);

  if (status === "not_found") return <div>Short link not found</div>;
  if (status === "expired") return <div>Short link expired</div>;
  return <div>Redirecting...</div>;
}
