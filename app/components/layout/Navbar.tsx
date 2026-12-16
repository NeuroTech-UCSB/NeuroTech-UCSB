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

const PAGE_SECTIONS: Record<string, string[]> = {
  "/about": ["", "why", "neurotechx"],
  "/explore": ["workshops", "events", "faq"],
};

export default function Navbar() {
  const pathname = usePathname();
  const navGroups = getMainNavigation();
  const settings = getSiteSettings();

  const scrollY = useSyncExternalStore(
    subscribeScroll,
    getScrollY,
    getServerScrollY
  );
  const scrolled = scrollY > 32;

  const [overLight, setOverLight] = useState(false);
  const [activeSectionState, setActiveSectionState] = useState<{
    path: string;
    section: string;
  } | null>(null);

  const activeSection =
    activeSectionState?.path === pathname
      ? activeSectionState.section
      : PAGE_SECTIONS[pathname]?.[0] ?? null;

  useEffect(() => {
    const sectionIds = PAGE_SECTIONS[pathname];
    if (!sectionIds) return;

    let rafId = 0;

    const updateActiveSection = () => {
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
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    rafId = requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("hashchange", onScrollOrResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("hashchange", onScrollOrResize);
    };
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;

    const checkTheme = () => {
      const lightBands = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="light"]'
      );
      const darkOverlays = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="dark"]'
      );
      const navMidY = 36;
      let isLight = false;

      lightBands.forEach((band) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= navMidY && rect.bottom >= navMidY) {
          isLight = true;
        }
      });

      if (isLight) {
        darkOverlays.forEach((overlay) => {
          const rect = overlay.getBoundingClientRect();
          if (rect.top <= navMidY && rect.bottom >= navMidY) {
            isLight = false;
          }
        });
      }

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

  const isItemActive = (itemHref: string) => {
    const [itemPath, itemHash = ""] = itemHref.split("#");
    if (pathname !== itemPath) return false;
    if (PAGE_SECTIONS[pathname]) {
      return itemHash === (activeSection ?? PAGE_SECTIONS[pathname][0]);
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
            NeuroTech<span className="nav-brand-accent">@UCSB</span>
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
            )
          )}

          <div className="nav-divider" aria-hidden="true" />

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
                  {group.href && ENABLE_SUBPAGE_LINKS ? (
                    <Link
                      href={group.href}
                      onClick={() => handleSamePageTopClick(group.href!)}
                      className="nav-mobile-group-link"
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
  isItemActive,
  onOpenHover,
  onTriggerClick,
  onNavigateTop,
  onClose,
}: {
  group: NavGroup;
  isOpen: boolean;
  isCurrent: boolean;
  isItemActive: (href: string) => boolean;
  onOpenHover: () => void;
  onTriggerClick: () => void;
  onNavigateTop: (href: string) => void;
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

  const chevronSvg = (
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
  );

  return (
    <div
      className="nav-dropdown-wrapper"
      onMouseEnter={onOpenHover}
      onMouseLeave={onClose}
    >
      {group.href && ENABLE_SUBPAGE_LINKS ? (
        <span
          className={`nav-dropdown-trigger nav-dropdown-split ${
            isOpen ? "is-open" : ""
          } ${isCurrent ? "is-current" : ""}`}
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
            {chevronSvg}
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
          {chevronSvg}
        </button>
      )}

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
  item: NavChildItem;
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
      onClick={() => onNavigateTop(item.href)}
      aria-current={
        isActive ? (item.href.includes("#") ? "location" : "page") : undefined
      }
      className={`nav-dropdown-item ${item.isOverview ? "is-overview" : ""} ${
        isActive ? "is-active-item" : ""
      }`}
    >
      <div className="nav-dropdown-item-top">
        <span className="nav-dropdown-item-label">{item.label}</span>
        {isActive ? (
          <span className="nav-active-pill">
            <span className="nav-active-dot" aria-hidden="true" />
            Viewing
          </span>
        ) : item.isOverview ? (
          <span className="nav-external-arrow" aria-hidden="true">
            →
          </span>
        ) : null}
      </div>
      {item.description && (
        <p className="nav-dropdown-item-desc">{item.description}</p>
      )}
    </Link>
  );
}

function MobileMenuItem({
  item,
  isActive,
  onNavigateTop,
  onClose,
}: {
  item: NavChildItem;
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

  if (!ENABLE_SUBPAGE_LINKS) {
    return (
      <button type="button" onClick={onClose} className="nav-mobile-link">
        <span>{item.label}</span>
        <span className="nav-soon-note">Soon</span>
      </button>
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
      {isActive && (
        <span className="nav-active-pill">
          <span className="nav-active-dot" aria-hidden="true" />
          Viewing
        </span>
      )}
    </Link>
  );
}
