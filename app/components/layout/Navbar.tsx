"use client";
// Runs in the browser because the navbar reacts to hover, clicks, scrolling,
// and keyboard keys (like Escape to close menus).

import Link from "next/link"; // Next.js version of an HTML <a href="..."> tag that switches pages smoothly
import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { getMainNavigation } from "@/content/get-content";
import type { MenuSubItem, NavigationMenuGroup } from "@/content/types";
import { ClubLogo } from "./ClubLogo";
import "./navbar.css";

/**
 * ============================================================================
 * TOP NAVIGATION BAR
 * ============================================================================
 *
 * - Edit menu titles and links inside `content/navigation.ts`.
 * - Edit navbar spacing, colors, and dropdown sizing inside `navbar.css`.
 * - Automatically flips between dark and light ink when scrolling over a
 *   `.light-surface` section.
 */

// Sections tracked on single-page layouts so the submenu shows a "Viewing" label
const TRACKED_PAGE_SECTIONS: Record<string, string[]> = {
  "/about": ["", "why", "neurotechx"],
  "/explore": ["workshops", "events", "faq"],
};

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const navGroups = getMainNavigation();

  // Tracks whether the navbar is floating over a light background section
  const [overLightState, setOverLightState] = useState<{
    path: string;
    light: boolean;
  }>({ path: pathname, light: false });
  const isOverLightSection =
    overLightState.path === pathname && overLightState.light;

  const [hasScrolled, setHasScrolled] = useState(false);

  // Tracks which section on `/about` or `/explore` the reader is viewing
  const [activeSectionState, setActiveSectionState] = useState<{
    path: string;
    section: string;
  } | null>(null);

  const activeSection =
    activeSectionState?.path === pathname
      ? activeSectionState.section
      : TRACKED_PAGE_SECTIONS[pathname]?.[0] ?? null;

  // Listen to scroll events to switch navbar colors cleanly over light sections
  useEffect(() => {
    let rafId = 0;

    const updateHeaderColors = () => {
      rafId = 0;
      setHasScrolled(window.scrollY > 24);

      const navbarMiddleY = 44;
      let overLight = false;

      document
        .querySelectorAll<HTMLElement>(
          '.light-surface, [data-nav-theme="light"]'
        )
        .forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= navbarMiddleY && rect.bottom >= navbarMiddleY) {
            overLight = true;
          }
        });

      // If a dark curved overlay covers the light section, flip back to dark mode
      if (overLight) {
        document
          .querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')
          .forEach((darkOverlay) => {
            const rect = darkOverlay.getBoundingClientRect();
            if (rect.top <= navbarMiddleY && rect.bottom >= navbarMiddleY) {
              overLight = false;
            }
          });
      }

      setOverLightState((prev) =>
        prev.path === pathname && prev.light === overLight
          ? prev
          : { path: pathname, light: overLight }
      );
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateHeaderColors);
    };

    updateHeaderColors();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Live scroll-spy for `/about` and `/explore`
  useEffect(() => {
    const sectionIds = TRACKED_PAGE_SECTIONS[pathname];
    if (!sectionIds) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const triggerY = Math.min(window.innerHeight * 0.36, 260);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        if (!id) continue;
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        const lastId = sectionIds[sectionIds.length - 1];
        const lastEl = lastId ? document.getElementById(lastId) : null;
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight) {
          current = lastId;
        }
      }

      setActiveSectionState((prev) =>
        prev?.path === pathname && prev.section === current
          ? prev
          : { path: pathname, section: current }
      );
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("hashchange", onScrollOrResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("hashchange", onScrollOrResize);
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

  const isGroupCurrent = (group: NavigationMenuGroup) => {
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

  const isItemActive = (itemHref: string) => {
    const [itemPath, itemHash = ""] = itemHref.split("#");
    if (pathname !== itemPath) return false;
    if (TRACKED_PAGE_SECTIONS[pathname]) {
      return itemHash === (activeSection ?? TRACKED_PAGE_SECTIONS[pathname][0]);
    }
    return itemHash === "";
  };

  const handleSamePageTopClick = (href: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (href === pathname && !href.includes("#")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Reference to the <header> tag so clicking outside closes any open menu
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownState(null);
        setMobileState({ path: pathname, open: false });
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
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

  return (
    <header
      ref={headerRef}
      className={`site-header ${hasScrolled ? "is-scrolled" : ""} ${
        isOverLightSection && !mobileOpen ? "is-over-light" : ""
      }`}
    >
      <nav aria-label="Primary navigation" className="site-navbar">
        {/* Top-left club logo (`app/icon.png`) */}
        <Link
          href="/"
          className="nav-brand"
          onClick={() => handleSamePageTopClick("/")}
        >
          <ClubLogo size={32} />
          <span className="nav-brand-name">
            NeuroTech<span className="nav-brand-accent">@UCSB</span>
          </span>
        </Link>

        {/* Center desktop links with animated blue EEG underline & compact submenus */}
        <div className="nav-desktop">
          {navGroups.map((group) => (
            <DesktopDropdown
              key={group.id}
              group={group}
              isOpen={openDropdown === group.id}
              isCurrent={isGroupCurrent(group)}
              isItemActive={isItemActive}
              onOpenHover={() => setOpenDropdown(group.id, true)}
              onTriggerClick={() => {
                if (openDropdown === group.id && !openViaHover) {
                  setOpenDropdown(null);
                } else {
                  setOpenDropdown(group.id, false);
                }
              }}
              onNavigateTop={handleSamePageTopClick}
              onClose={() => setOpenDropdown(null)}
            />
          ))}
        </div>

        {/* Right Join Us pill CTA + mobile menu toggle */}
        <div className="nav-right">
          <Link
            href="/apply"
            className={`nav-join-button ${pathname === "/apply" ? "is-current" : ""}`}
            onClick={() => handleSamePageTopClick("/apply")}
          >
            <span>Join Us</span>
            <span aria-hidden="true">→</span>
          </Link>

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
              strokeWidth={1.9}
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

      {/* Full-screen mobile menu drawer */}
      {mobileOpen && (
        <div id="mobile-nav-drawer" className="nav-mobile-drawer">
          <div className="nav-mobile-inner">
            {navGroups.map((group) => (
              <div key={group.id} className="nav-mobile-group">
                {group.href ? (
                  <Link
                    href={group.href}
                    onClick={() => handleSamePageTopClick(group.href!)}
                    className={`nav-mobile-group-link ${
                      isGroupCurrent(group) ? "is-current" : ""
                    }`}
                  >
                    <span>{group.label}</span>
                    <span className="nav-external-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ) : (
                  <p className="nav-mobile-group-title">{group.label}</p>
                )}

                <ul className="nav-mobile-list">
                  {group.items.map((item) => (
                    <li key={`${group.id}-${item.label}`}>
                      <MobileMenuItem
                        item={item}
                        isActive={isItemActive(item.href)}
                        onNavigateTop={handleSamePageTopClick}
                        onClose={() => setMobileOpen(false)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <Link
              href="/apply"
              onClick={() => handleSamePageTopClick("/apply")}
              className="nav-join-button nav-mobile-join"
            >
              <span>Join Us</span>
              <span aria-hidden="true">→</span>
            </Link>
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
  isItemActive,
  onOpenHover,
  onTriggerClick,
  onNavigateTop,
  onClose,
}: {
  group: NavigationMenuGroup;
  isOpen: boolean;
  isCurrent: boolean;
  isItemActive: (href: string) => boolean;
  onOpenHover: () => void;
  onTriggerClick: () => void;
  onNavigateTop: (href: string) => void;
  onClose: () => void;
}) {
  const menuId = `nav-menu-${group.id}`;
  const isProjectsMenu = group.id === "projects";

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" && !isOpen) {
      event.preventDefault();
      onTriggerClick();
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      onClose();
    }
  };

  const chevronIcon = (
    <svg
      className="nav-chevron"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
    </svg>
  );

  return (
    <div
      className="nav-dropdown-wrapper"
      onMouseEnter={onOpenHover}
      onMouseLeave={onClose}
    >
      {group.href ? (
        <span
          className={`nav-dropdown-trigger ${isOpen ? "is-open" : ""} ${
            isCurrent ? "is-current" : ""
          }`}
        >
          <Link
            href={group.href}
            onClick={() => onNavigateTop(group.href!)}
            aria-current={isCurrent ? "page" : undefined}
            className="nav-dropdown-label-link"
          >
            {group.label}
          </Link>
          <button
            type="button"
            onClick={onTriggerClick}
            onKeyDown={handleKeyDown}
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label={`Toggle ${group.label} menu`}
            className="nav-dropdown-caret-btn"
          >
            {chevronIcon}
          </button>
        </span>
      ) : (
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
          {chevronIcon}
        </button>
      )}

      {/* Slim single-column floating menu */}
      {isOpen && (
        <div
          id={menuId}
          className={`nav-dropdown-panel-wrap ${
            isProjectsMenu ? "is-projects" : ""
          }`}
        >
          <div className="nav-dropdown-panel">
            <ul className="nav-dropdown-list">
              {group.items.map((item) => (
                <li
                  key={`${group.id}-${item.label}`}
                  className={item.isOverview ? "nav-dropdown-overview-row" : ""}
                >
                  <DesktopMenuItem
                    item={item}
                    isActive={isItemActive(item.href)}
                    onNavigateTop={onNavigateTop}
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
  onNavigateTop,
  onClose,
}: {
  item: MenuSubItem;
  isActive: boolean;
  onNavigateTop: (href: string) => void;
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
        <span className="nav-dropdown-item-label">{item.label}</span>
        <span className="nav-external-arrow" aria-hidden="true">
          ↗
        </span>
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={() => onNavigateTop(item.href)}
      aria-current={
        isActive ? (item.href.includes("#") ? "location" : "page") : undefined
      }
      className={`nav-dropdown-item ${item.isOverview ? "is-overview" : ""} ${
        isActive ? "is-active-item" : ""
      }`}
    >
      <span className="nav-dropdown-item-label">{item.label}</span>
      {isActive ? (
        <span className="nav-active-pill">Viewing</span>
      ) : item.isOverview ? (
        <span className="nav-external-arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </Link>
  );
}

function MobileMenuItem({
  item,
  isActive,
  onNavigateTop,
  onClose,
}: {
  item: MenuSubItem;
  isActive: boolean;
  onNavigateTop: (href: string) => void;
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

  return (
    <Link
      href={item.href}
      onClick={() => onNavigateTop(item.href)}
      aria-current={
        isActive ? (item.href.includes("#") ? "location" : "page") : undefined
      }
      className={`nav-mobile-link ${isActive ? "is-active-item" : ""}`}
    >
      <span>{item.label}</span>
      {isActive && <span className="nav-active-pill">Viewing</span>}
    </Link>
  );
}
