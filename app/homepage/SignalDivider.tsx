/**
 * ============================================================================
 * SIGNAL DIVIDER — From the Club's Figma Design System
 * ============================================================================
 *
 * Mirrors the clean Neural Cyan hairline + 3-bar pulse accent from
 * 02-figma-color-and-type.png. Purely decorative divider (not a club logo).
 */

export function SignalDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`signal-divider ${className}`} aria-hidden="true">
      <div className="signal-divider-line" />
      <div className="signal-divider-bars">
        <span className="signal-bar signal-bar-sm" />
        <span className="signal-bar signal-bar-lg" />
        <span className="signal-bar signal-bar-md" />
      </div>
    </div>
  );
}
