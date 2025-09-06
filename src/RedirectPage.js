import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { readStore, saveNewShortLink } from "./api/storage";
import { audit } from "./api/loggingMiddleware";

export default function RedirectPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const store = readStore();
    const link = store.urls[code];

    if (!link) {
      navigate("/"); // Shortcode not found
      return;
    }

    const now = Date.now();

    // Get actual location
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = `${position.coords.latitude.toFixed(3)}, ${position.coords.longitude.toFixed(3)}`;
        link.clicks += 1;
        link.clickEvents.push({ timestamp: now, location });
        saveNewShortLink(link);
        audit("URL_CLICK", { shortcode: code, original: link.original, location });
        window.location.href = link.original;
      },
      (error) => {
        // fallback if user denies permission
        link.clicks += 1;
        link.clickEvents.push({ timestamp: now, location: "Unknown" });
        saveNewShortLink(link);
        audit("URL_CLICK", { shortcode: code, original: link.original, location: "Unknown" });
        window.location.href = link.original;
      }
    );
  }, [code, navigate]);

  return <div>Redirecting...</div>;
}
