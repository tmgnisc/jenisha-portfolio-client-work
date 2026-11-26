"use client";

import { useEffect } from "react";

export type WfScript = { src?: string; code?: string };

export type WebflowRuntimeProps = {
  /** Values from the original <html data-wf-*> attributes. */
  wf: {
    pageId?: string | null;
    site?: string | null;
    domain?: string | null;
  };
  /** Scripts to replay, in exact document order (webfont → jquery → webflow → lenis …). */
  scripts: WfScript[];
};

/**
 * Faithfully re-plays a Webflow page's script sequence after the preserved
 * markup is in the DOM. Scripts are injected one-at-a-time, awaiting each
 * external load before the next, so ordering (jQuery before webflow.js,
 * webfont.js before WebFont.load, etc.) matches the original static export.
 */
export default function WebflowRuntime({ wf, scripts }: WebflowRuntimeProps) {
  useEffect(() => {
    let cancelled = false;

    const el = document.documentElement;
    if (wf.pageId) el.setAttribute("data-wf-page", wf.pageId);
    if (wf.site) el.setAttribute("data-wf-site", wf.site);
    if (wf.domain) el.setAttribute("data-wf-domain", wf.domain);

    const loadOne = (s: WfScript) =>
      new Promise<void>((resolve) => {
        const script = document.createElement("script");
        script.setAttribute("data-wf-runtime", "1");
        if (s.src) {
          script.src = s.src;
          script.async = false;
          script.onload = () => resolve();
          script.onerror = () => resolve(); // never block the chain
          document.body.appendChild(script);
        } else {
          script.type = "text/javascript";
          script.text = s.code ?? "";
          document.body.appendChild(script);
          resolve();
        }
      });

    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        await loadOne(s);
      }
    })();

    return () => {
      cancelled = true;
    };
    // Run once on mount; props are static per route.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
