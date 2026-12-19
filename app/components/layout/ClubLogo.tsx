import Image from "next/image";
import clubIcon from "@/app/icon.png";

/**
 * ============================================================================
 * CLUB LOGO — Single Component Used Across Navbar & Footer
 * ============================================================================
 *
 * Uses `app/icon.png` (the official NeuroTech@UCSB circuit-brain emblem,
 * which Next.js also serves automatically as the browser favicon).
 *
 * TO SWAP THE LOGO LATER:
 * Replace `app/icon.png` with the new square PNG (keeping the filename
 * `icon.png`) — the favicon, navbar, and footer will all update at once.
 */

interface ClubLogoProps {
  size?: number;
  className?: string;
}

export function ClubLogo({ size = 34, className = "" }: ClubLogoProps) {
  return (
    <span
      className={`club-logo-badge ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src={clubIcon}
        alt=""
        width={size}
        height={size}
        loading="eager"
        className="club-logo-image"
        style={{ width: size, height: size }}
      />
    </span>
  );
}
