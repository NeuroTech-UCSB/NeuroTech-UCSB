import Image from "next/image";
import clubIcon from "@/app/icon.png";

/**
 * ============================================================================
 * CLUB LOGO — Single Component Used Across Navbar, Footer & About Page
 * ============================================================================
 *
 * Uses `app/icon.png` (the official NeuroTech @ UCSB circuit-brain emblem,
 * which Next.js also uses automatically as the browser favicon).
 *
 * TO SWAP THE LOGO LATER:
 * Simply replace `app/icon.png` with the new square PNG (keeping the filename
 * `icon.png`) — the favicon, navbar, footer, and About page will all update
 * at once.
 */

interface ClubLogoProps {
  /** Pixel width/height of the square logo badge */
  size?: number;
  className?: string;
}

export function ClubLogo({ size = 34, className = "" }: ClubLogoProps) {
  const imageSize = Math.round(size * 0.78);

  return (
    <span
      className={`club-logo-badge ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src={clubIcon}
        alt=""
        width={imageSize}
        height={imageSize}
        loading="eager"
        className="club-logo-image"
        style={{ width: imageSize, height: imageSize }}
      />
    </span>
  );
}
