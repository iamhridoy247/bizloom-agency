"use client";

import { useEffect } from "react";

const VISIT_TOKEN_KEY = "portfolio-visit-token";

export default function VisitTracker() {
  useEffect(() => {
    const notifyVisit = async () => {
      if (typeof window === "undefined") {
        return;
      }

      const existingToken = window.sessionStorage.getItem(VISIT_TOKEN_KEY);
      const visitToken = existingToken || crypto.randomUUID();

      if (!existingToken) {
        window.sessionStorage.setItem(VISIT_TOKEN_KEY, visitToken);
      }

      try {
        const response = await fetch("/api/visit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-page-name": "home",
            "x-visit-token": visitToken,
          },
        });

        if (!response.ok) {
          const errorMessage = await response.text();
          throw new Error(
            `Visit tracking request failed (${response.status}): ${errorMessage}`,
          );
        }
      } catch (error) {
        console.error("Visit tracking failed:", error);
      }
    };

    notifyVisit();
  }, []);

  return null;
}
