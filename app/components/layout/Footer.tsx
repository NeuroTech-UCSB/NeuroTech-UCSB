"use client";
// Runs in the browser because it handles the Contact form, Copy Email button,
// and Pause/Play Animations toggle.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getMainNavigation, getSiteSettings } from "@/content/get-content";
import { ClubLogo } from "./ClubLogo";
import { useAnimationSettings } from "./AnimationSettings";
import "./footer.css";

/**
 * ============================================================================
 * SITE FOOTER — Bottom Links, Socials & Contact Email Form
 * ============================================================================
 *
 * - On the Homepage (`/`) and About page (`/about`), shows the full footer
 *   with the interactive Contact Us email draft form.
 * - On interior pages (`/projects`, `/explore`, `/apply`, `/publications`),
 *   shows a slimmer footer to keep pages clean.
 * - Email address and social links come from `content/site-settings.ts`.
 */

const CONTACT_TOPICS = [
  "General Question",
  "Joining a Project Team",
  "Faculty / Lab Collaboration",
  "Sponsorship & Events",
];

const FULL_FOOTER_PATHS = ["/", "/about"];

export default function Footer() {
  const pathname = usePathname() ?? "/";
  const navGroups = getMainNavigation();
  const settings = getSiteSettings();
  const { reducedMotion, toggleMotion } = useAnimationSettings();

  const showFullFooter = FULL_FOOTER_PATHS.some((path) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`)
  );

  // Stores what the visitor types into the contact form
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [launchedDraft, setLaunchedDraft] = useState(false);

  const clubEmail = settings.contactEmail ?? "neurotech.ucsb@gmail.com";

  // Copies the club email address to the visitor's clipboard
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(clubEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  // Opens the visitor's default email app with a pre-filled draft
  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim() || "Website Visitor";
    const subject = `[NeuroTech@UCSB] ${topic} — ${cleanName}`;
    const body = `Hi NeuroTech@UCSB,\n\n${message.trim()}\n\n— ${cleanName}`;
    const mailtoUrl = `mailto:${encodeURIComponent(clubEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setLaunchedDraft(true);
  };

  // Compact footer for interior pages
  if (!showFullFooter) {
    return (
      <footer id="contact" className="site-footer site-footer-compact">
        <ClubLogo size={260} className="footer-watermark" />
        <div className="wide-container">
          <div className="footer-compact-top">
            <div className="footer-brand-col">
              <Link href="/" className="footer-brand-link">
                <ClubLogo size={30} />
                <span className="footer-brand-name">
                  NeuroTech<span className="nav-brand-accent">@UCSB</span>
                </span>
              </Link>
              <p className="footer-university">{settings.university}</p>

              <div className="footer-email-row">
                <a href={`mailto:${clubEmail}`} className="footer-email-link">
                  {clubEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`footer-copy-pill ${copied ? "is-copied" : ""}`}
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="footer-links-col">
              <nav aria-label="Footer navigation" className="footer-nav-row">
                <Link href="/" className="footer-nav-link">
                  Home
                </Link>
                {navGroups.map((group) =>
                  group.href ? (
                    <Link
                      key={group.id}
                      href={group.href}
                      className="footer-nav-link"
                    >
                      {group.label}
                    </Link>
                  ) : null
                )}
                <Link href="/apply" className="footer-nav-link">
                  Join Us
                </Link>
                <Link href="/#contact" className="footer-nav-link">
                  Contact us →
                </Link>
              </nav>

              <div className="footer-social-row">
                {settings.socials
                  .filter((social) => Boolean(social.href))
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-link"
                    >
                      <span>{social.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} {settings.clubName}
            </p>

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={reducedMotion}
              className="footer-motion-btn"
            >
              <span
                className={`footer-motion-dot ${reducedMotion ? "is-off" : ""}`}
                aria-hidden="true"
              />
              {reducedMotion ? "Play animations" : "Pause animations"}
            </button>
          </div>
        </div>
      </footer>
    );
  }

  // Full footer with embedded Contact Us form (Homepage & About)
  return (
    <footer id="contact" className="site-footer">
      <ClubLogo size={340} className="footer-watermark" />
      <div className="wide-container">
        <div className="footer-full-grid">
          <div className="footer-brand-col">
            <Link href="/" className="footer-brand-link">
              <ClubLogo size={32} />
              <span className="footer-brand-name">
                NeuroTech<span className="nav-brand-accent">@UCSB</span>
              </span>
            </Link>

            <p className="footer-description">
              A student-run neurotechnology club at the {settings.university}.
              Undergraduates across engineering, neuroscience, computer science,
              and writing build neural hardware and run research together on
              campus.
            </p>

            <div className="footer-email-row">
              <a href={`mailto:${clubEmail}`} className="footer-email-link">
                {clubEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`footer-copy-pill ${copied ? "is-copied" : ""}`}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <nav aria-label="Footer navigation" className="footer-nav-row">
              {navGroups.map((group) =>
                group.href ? (
                  <Link
                    key={group.id}
                    href={group.href}
                    className="footer-nav-link"
                  >
                    {group.label}
                  </Link>
                ) : null
              )}
              <Link href="/apply" className="footer-nav-link">
                Join Us
              </Link>
            </nav>

            <div className="footer-social-row">
              {settings.socials
                .filter((social) => Boolean(social.href))
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                  >
                    <span>{social.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
            </div>
          </div>

          {/* Embedded Contact Us composer */}
          <div className="footer-contact-panel">
            <div className="footer-contact-head">
              <h2 className="footer-contact-heading">Contact us</h2>
              <p className="footer-contact-sub">
                Send a message to our officers, project leads, or sponsorship
                team.
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="contact-form">
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="contact-label">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="contact-input"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-topic" className="contact-label">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="contact-select"
                  >
                    {CONTACT_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message" className="contact-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about a project team, workshop, faculty study, or sponsoring the club"
                  className="contact-textarea"
                />
              </div>

              <div className="contact-form-actions">
                <button type="submit" className="pill-btn">
                  <span>Compose Email</span>
                  <span className="arrow-glyph" aria-hidden="true">
                    →
                  </span>
                </button>
                <span className="contact-helper-note">
                  Opens your email app addressed to {clubEmail}
                </span>
              </div>

              {launchedDraft && (
                <p className="contact-status-feedback" role="status">
                  Email draft ready. If your mail app did not open, click Copy
                  next to {clubEmail}.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {settings.clubName}
          </p>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={reducedMotion}
            className="footer-motion-btn"
          >
            <span
              className={`footer-motion-dot ${reducedMotion ? "is-off" : ""}`}
              aria-hidden="true"
            />
            {reducedMotion ? "Play animations" : "Pause animations"}
          </button>
        </div>
      </div>
    </footer>
  );
}
