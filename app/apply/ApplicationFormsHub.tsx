"use client";
// Runs in the browser so clicking tabs switches between embedded Google Forms.

import { useState } from "react";
import type { ApplicationFormTrack } from "@/content/types";

interface ApplicationFormsHubProps {
  forms: ApplicationFormTrack[];
}

/**
 * ============================================================================
 * APPLICATION FORMS HUB — Tabbed Embedded Google Forms for `/apply`
 * ============================================================================
 *
 * Automatically turns any normal Google Form share link (`/viewform`) into an
 * embeddable iframe URL (`?embedded=true`) so students can apply directly on
 * the page (or open the form in a new tab).
 */
function toEmbeddableGoogleFormUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes("docs.google.com")) {
      parsed.searchParams.set("embedded", "true");
    }
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export function ApplicationFormsHub({ forms }: ApplicationFormsHubProps) {
  const [selectedId, setSelectedId] = useState<string>(forms[0]?.id ?? "");
  const activeForm =
    forms.find((form) => form.id === selectedId) ?? forms[0] ?? null;

  if (!activeForm || !activeForm.formUrl) return null;

  const embedUrl = toEmbeddableGoogleFormUrl(activeForm.formUrl);

  return (
    <section
      aria-labelledby="application-forms-heading"
      className="apply-forms-section"
    >
      <div className="page-container">
        <div className="apply-forms-head">
          <p className="section-label">Open Applications</p>
          <h2 id="application-forms-heading">Choose an application track</h2>
          <p>
            Pick the role or team you want to apply for below. You can submit
            directly on this page or open the form in a new tab.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Available application forms"
          className="apply-forms-tabs"
        >
          {forms.map((form) => {
            const isSelected = form.id === activeForm.id;
            return (
              <button
                key={form.id}
                type="button"
                role="tab"
                id={`apply-tab-${form.id}`}
                aria-selected={isSelected}
                aria-controls={`apply-panel-${form.id}`}
                onClick={() => setSelectedId(form.id)}
                className={`apply-form-tab ${isSelected ? "is-active" : ""}`}
              >
                {form.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`apply-panel-${activeForm.id}`}
          aria-labelledby={`apply-tab-${activeForm.id}`}
          className="apply-form-panel"
        >
          <div className="apply-form-panel-bar">
            <div>
              <h3 className="apply-form-panel-title">{activeForm.label}</h3>
              <p className="apply-form-panel-summary">{activeForm.summary}</p>
            </div>

            <a
              href={activeForm.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn-outline"
            >
              <span>Open form in new tab</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="apply-form-iframe-wrap">
            <iframe
              key={activeForm.id}
              src={embedUrl}
              title={`${activeForm.label} application form`}
              className="apply-form-iframe"
              loading="lazy"
            >
              Loading application form…
            </iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
