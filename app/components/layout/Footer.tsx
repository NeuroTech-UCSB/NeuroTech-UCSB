"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ENABLE_SUBPAGE_LINKS,
  getMainNavigation,
  getSiteSettings,
} from "@/content/get-content";
import { SignalDivider } from "@/app/homepage/SignalDivider";
import { ClubLogo } from "./ClubLogo";
import { useMotionPreference } from "./MotionProvider";
import "./footer.css";

const CONTACT_TOPICS = [
  "General Question",
  "Joining a Project Team",
  "Faculty / Lab Collaboration",
  "Sponsorship & Events",
];

/**
 * Pages that show the full footer with the embedded "Contact us" email composer.
 * All other pages (such as `/projects`) automatically show the slim compact footer.
 */
const FULL_FOOTER_PATHS = ["/", "/about"];

export default function Footer() {
  const pathname = usePathname() ?? "/";
  const navGroups = getMainNavigation();
  const settings = getSiteSettings();
  const { reducedMotion, toggleMotion } = useMotionPreference();

  const showFullFooter = FULL_FOOTER_PATHS.some((path) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`)
  );

  const [name, setName] = useState("");
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [launchedDraft, setLaunchedDraft] = useState(false);

  const clubEmail = settings.contactEmail ?? "neurotech.ucsb@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(clubEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim() || "Website Visitor";
    const subject = `[NeuroTech @ UCSB] ${topic} — ${cleanName}`;
    const body = `Hi NeuroTech @ UCSB,\n\n${message.trim()}\n\n— ${cleanName}`;
    const mailtoUrl = `mailto:${encodeURIComponent(clubEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setLaunchedDraft(true);
  };

  if (!showFullFooter) {
    return (
      <footer id="contact" className="site-footer site-footer-compact">
        <div className="footer-compact-container">
          <div className="footer-compact-main">
            <Link href="/" className="footer-brand-link">
              <ClubLogo size={28} />
              <span className="footer-compact-brand">
                NeuroTech <span className="nav-brand-accent">@ UCSB</span>
              </span>
            </Link>

            <nav aria-label="Footer sections" className="footer-compact-nav">
              <Link href="/" className="footer-quick-item">
                Home
              </Link>
              {navGroups.map((group) =>
                (ENABLE_SUBPAGE_LINKS || group.isDirectLink) && group.href ? (
                  <Link
                    key={group.id}
                    href={group.href}
                    className="footer-quick-item"
                  >
                    {group.label}
                  </Link>
                ) : (
                  <span key={group.id} className="footer-quick-item">
                    {group.label}
                  </span>
                )
              )}
              <Link href="/#contact" className="footer-quick-item">
                Contact
              </Link>
            </nav>

            <div className="footer-compact-socials">
              {settings.socials
                .filter((social) => Boolean(social.href))
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.href as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-compact-social-link"
                  >
                    <span>{social.label}</span>
                    <span className="footer-social-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
            </div>
          </div>

          <div className="footer-compact-bottom">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} {settings.clubName} ·{" "}
              <a href={`mailto:${clubEmail}`} className="footer-compact-email">
                {clubEmail}
              </a>
            </p>

            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={reducedMotion}
              className="nav-motion-button"
            >
              <span
                className={`nav-motion-dot ${reducedMotion ? "is-off" : ""}`}
                aria-hidden="true"
              />
              {reducedMotion ? "Reduced motion active" : "Motion enabled — Pause"}
            </button>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-container">
        <SignalDivider className="footer-top-divider" />

        <div className="footer-grid">
          {/* Left column: Brand, compact section links, and confirmed socials */}
          <div className="footer-info-column">
            <Link href="/" className="footer-brand-link">
              <ClubLogo size={32} />
              <span className="footer-brand-name">
                NeuroTech <span className="nav-brand-accent">@ UCSB</span>
              </span>
            </Link>

            <p className="footer-description">
              A student-run neurotechnology organization at the{" "}
              {settings.university}. Undergraduates across engineering,
              neuroscience, computer science, and writing build neural hardware
              and run research together on campus.
            </p>

            <nav aria-label="Footer sections" className="footer-quick-nav">
              {navGroups.map((group) =>
                (ENABLE_SUBPAGE_LINKS || group.isDirectLink) && group.href ? (
                  <Link
                    key={group.id}
                    href={group.href}
                    className="footer-quick-item"
                  >
                    {group.label}
                  </Link>
                ) : (
                  <span key={group.id} className="footer-quick-item">
                    {group.label}
                  </span>
                )
              )}
            </nav>

            <div className="footer-socials">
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
                    <span className="footer-social-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
            </div>
          </div>

          {/* Right column: Interactive embedded Contact composer */}
          <div className="footer-contact-card">
            <div className="footer-contact-header">
              <h2 className="footer-contact-heading">Contact us</h2>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`footer-copy-email-btn ${copied ? "is-copied" : ""}`}
              >
                {copied && (
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="success-check-svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="success-check-path"
                    />
                  </svg>
                )}
                <span className="text-swap-slot">
                  <span className={`text-swap-track ${copied ? "is-swapped" : ""}`}>
                    <span aria-hidden={copied}>Copy {clubEmail}</span>
                    <span aria-hidden={!copied}>Copied to clipboard</span>
                  </span>
                </span>
              </button>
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
                  placeholder="Ask about a project team, workshop, lab partnership, or sponsorship..."
                  className="contact-textarea"
                />
              </div>

              <div className="contact-form-footer">
                <button type="submit" className="contact-submit-btn">
                  <span>Compose Email</span>
                  <span aria-hidden="true">→</span>
                </button>

                <p className="contact-helper-note">
                  Opens your email app addressed to {clubEmail}
                </p>
              </div>

              {launchedDraft && (
                <p className="contact-status-feedback" role="status">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    className="success-check-svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="success-check-path"
                    />
                  </svg>
                  <span>
                    Email draft ready — if your mail app did not open, click
                    Copy above.
                  </span>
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
            className="nav-motion-button"
          >
            <span
              className={`nav-motion-dot ${reducedMotion ? "is-off" : ""}`}
              aria-hidden="true"
            />
            {reducedMotion ? "Reduced motion active" : "Motion enabled — Pause"}
          </button>
        </div>
      </div>
    </footer>
  );
}
