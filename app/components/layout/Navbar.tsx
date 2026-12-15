"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import {
  ENABLE_SUBPAGE_LINKS,
  getMainNavigation,
  getSiteSettings,
} from "@/content/get-content";
import type { NavChildItem, NavGroup } from "@/content/types";
import { ClubLogo } from "./ClubLogo";
import { useMotionPreference } from "./MotionProvider";
import "./navbar.css";

function subscribeScroll(callback: () => void): () => void {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrollY(): number {
  return window.scrollY;
}

function getServerScrollY(): number {
  return 0;
}

export default function Navbar() {
  const pathname = usePathname();
  const navGroups = getMainNavigation();
  const settings = getSiteSettings();
  const { reducedMotion, toggleMotion } = useMotionPreference();

  const scrollY = useSyncExternalStore(
    subscribeScroll,
    getScrollY,
    getServerScrollY
  );
  const scrolled = scrollY > 32;

  const [overLight, setOverLight] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const checkTheme = () => {
      const lightBands = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="light"]'
      );
      const navMidY = 36;
      let isLight = false;

      lightBands.forEach((band) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= navMidY && rect.bottom >= navMidY) {
          isLight = true;
        }
      });

      setOverLight(isLight);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkTheme);
    };

    rafId = requestAnimationFrame(checkTheme);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [pathname]);

  const [dropdownState, setDropdownState] = useState<{
    path: string;
    id: string;
    viaHover: boolean;
  } | null>(null);
  const [mobileState, setMobileState] = useState<{
    path: string;
    open: boolean;
  }>({ path: pathname, open: false });

  const openDropdown =
    dropdownState?.path === pathname ? dropdownState.id : null;
  const openViaHover = Boolean(
    dropdownState?.path === pathname && dropdownState.viaHover
  );
  const mobileOpen = mobileState.path === pathname && mobileState.open;

  const setOpenDropdown = (id: string | null, viaHover = false) => {
    setDropdownState(id ? { path: pathname, id, viaHover } : null);
  };
  const setMobileOpen = (open: boolean) => {
    setMobileState({ path: pathname, open });
  };

  const isGroupCurrent = (group: NavGroup) => {
    if (group.id === "about") return pathname === "/about";
    if (group.id === "projects") {
      return pathname === "/projects" || pathname.startsWith("/projects/");
    }
    if (group.id === "explore") return pathname === "/explore";
    if (group.id === "publishing") {
      return pathname.startsWith("/publications");
    }
    return false;
  };

  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownState(null);
        setMobileState({ path: pathname, open: false });
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownState(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [pathname]);

  const joinIsExternal =
    settings.application.status === "open" &&
    Boolean(settings.application.formUrl);

  return (
    <header
      ref={navRef}
      className={`site-header ${scrolled || mobileOpen ? "is-scrolled" : ""} ${
        overLight && !mobileOpen ? "is-over-light" : ""
      }`}
    >
      <nav aria-label="Primary navigation" className="site-navbar">
        {/* Top-left official club logo (app/icon.png via ClubLogo) */}
        <Link href="/" className="nav-brand">
          <ClubLogo size={36} />
          <span className="nav-brand-name">
            NeuroTech <span className="nav-brand-accent">@ UCSB</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="nav-desktop">
          {navGroups.map((group) =>
            group.isDirectLink && group.href ? (
              <Link
                key={group.id}
                href={group.href}
                aria-current={pathname === group.href ? "page" : undefined}
                className={`nav-direct-link ${
                  pathname === group.href ? "is-current" : ""
                }`}
              >
                {group.label}
              </Link>
            ) : (
              <DesktopDropdown
                key={group.id}
                group={group}
                isOpen={openDropdown === group.id}
                isCurrent={isGroupCurrent(group)}
                currentPath={pathname}
                onOpenHover={() => setOpenDropdown(group.id, true)}
                onTriggerClick={() => {
                  if (openDropdown === group.id && !openViaHover) {
                    setOpenDropdown(null);
                  } else {
                    setOpenDropdown(group.id, false);
                  }
                }}
                onClose={() => setOpenDropdown(null)}
              />
            )
          )}

          <div className="nav-divider" aria-hidden="true" />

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
            <span className="text-swap-slot">
              <span
                className={`text-swap-track ${
                  reducedMotion ? "is-swapped" : ""
                }`}
              >
                <span aria-hidden={reducedMotion}>Motion: On</span>
                <span aria-hidden={!reducedMotion}>Motion: Off</span>
              </span>
            </span>
          </button>

          {joinIsExternal ? (
            <a
              href={settings.application.formUrl as string}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-join-button"
            >
              Join <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <Link
              href={pathname === "/" ? "#join" : "/#join"}
              className="nav-join-button"
            >
              Join
            </Link>
          )}
        </div>

        {/* Mobile menu controls */}
        <div className="nav-mobile-controls">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={reducedMotion}
            className="nav-motion-button"
          >
            {reducedMotion ? "Motion: Off" : "Motion: On"}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="nav-hamburger"
          >
            <svg
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div id="mobile-nav-drawer" className="nav-mobile-drawer">
          <div className="nav-mobile-inner">
            {navGroups.map((group) =>
              group.isDirectLink && group.href ? (
                <div key={group.id} className="nav-mobile-group">
                  <Link
                    href={group.href}
                    aria-current={pathname === group.href ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`nav-mobile-direct-link ${
                      pathname === group.href ? "is-current" : ""
                    }`}
                  >
                    <span>{group.label}</span>
                    <span className="nav-external-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              ) : (
                <div key={group.id} className="nav-mobile-group">
                  <p className="nav-mobile-group-title">{group.label}</p>
                  <ul className="nav-mobile-list">
                    {group.items.map((item) => (
                      <li key={`${group.id}-${item.label}`}>
                        <MobileMenuItem
                          item={item}
                          onClose={() => setMobileOpen(false)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}

            {joinIsExternal ? (
              <a
                href={settings.application.formUrl as string}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="nav-join-button nav-mobile-join"
              >
                Join the Club <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link
                href={pathname === "/" ? "#join" : "/#join"}
                onClick={() => setMobileOpen(false)}
                className="nav-join-button nav-mobile-join"
              >
                Join the Club
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function DesktopDropdown({
  group,
  isOpen,
  isCurrent,
  currentPath,
  onOpenHover,
  onTriggerClick,
  onClose,
}: {
  group: NavGroup;
  isOpen: boolean;
  isCurrent: boolean;
  currentPath: string;
  onOpenHover: () => void;
  onTriggerClick: () => void;
  onClose: () => void;
}) {
  const menuId = `nav-menu-${group.id}`;
  const isWide = group.items.length > 4;

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" && !isOpen) {
      event.preventDefault();
      onTriggerClick();
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <div
      className="nav-dropdown-wrapper"
      onMouseEnter={onOpenHover}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={onTriggerClick}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className={`nav-dropdown-trigger ${isOpen ? "is-open" : ""} ${
          isCurrent ? "is-current" : ""
        }`}
      >
        <span>{group.label}</span>
        <svg
          className="nav-chevron"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
        </svg>
      </button>

      {isOpen && (
        <div
          id={menuId}
          className={`nav-dropdown-panel-wrap ${isWide ? "is-wide" : ""}`}
        >
          <div className="nav-dropdown-panel">
            <ul className={`nav-dropdown-list ${isWide ? "is-two-col" : ""}`}>
              {group.items.map((item) => (
                <li
                  key={`${group.id}-${item.label}`}
                  className={item.isOverview ? "nav-dropdown-overview-row" : ""}
                >
                  <DesktopMenuItem
                    item={item}
                    isActive={currentPath === item.href}
                    onClose={onClose}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function DesktopMenuItem({
  item,
  isActive,
  onClose,
}: {
  item: NavChildItem;
  isActive: boolean;
  onClose: () => void;
}) {
  if (item.isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="nav-dropdown-item"
      >
        <div className="nav-dropdown-item-top">
          <span className="nav-dropdown-item-label">{item.label}</span>
          <span className="nav-external-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        {item.description && (
          <p className="nav-dropdown-item-desc">{item.description}</p>
        )}
      </a>
    );
  }

  if (!ENABLE_SUBPAGE_LINKS) {
    return (
      <button
        type="button"
        onClick={onClose}
        className="nav-dropdown-item is-placeholder"
      >
        <div className="nav-dropdown-item-top">
          <span className="nav-dropdown-item-label">{item.label}</span>
          <span className="nav-soon-note">Soon</span>
        </div>
        {item.description && (
          <p className="nav-dropdown-item-desc">{item.description}</p>
        )}
      </button>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onClose}
      aria-current={isActive ? "page" : undefined}
      className={`nav-dropdown-item ${item.isOverview ? "is-overview" : ""} ${
        isActive ? "is-active-item" : ""
      }`}
    >
      <div className="nav-dropdown-item-top">
        <span className="nav-dropdown-item-label">{item.label}</span>
        {item.isOverview && (
          <span className="nav-external-arrow" aria-hidden="true">
            →
          </span>
        )}
      </div>
      {item.description && (
        <p className="nav-dropdown-item-desc">{item.description}</p>
      )}
    </Link>
  );
}

function MobileMenuItem({
  item,
  onClose,
}: {
  item: NavChildItem;
  onClose: () => void;
}) {
  if (item.isExternal) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="nav-mobile-link"
      >
        <span>{item.label}</span>
        <span className="nav-external-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }

  if (!ENABLE_SUBPAGE_LINKS) {
    return (
      <button type="button" onClick={onClose} className="nav-mobile-link">
        <span>{item.label}</span>
        <span className="nav-soon-note">Soon</span>
      </button>
    );
  }

  return (
    <Link href={item.href} onClick={onClose} className="nav-mobile-link">
      <span>{item.label}</span>
    </Link>
  );
}
