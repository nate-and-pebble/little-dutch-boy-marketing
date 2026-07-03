"use client";

import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";

const styles = {
  delft:
    "bg-delft text-cream hover:bg-delft-deep",
  cream:
    "bg-cream text-cocoa hover:bg-butter",
  cocoa:
    "bg-cocoa text-cream hover:bg-cocoa-deep",
  outline:
    "border border-cocoa/25 text-cocoa hover:border-cocoa hover:bg-cocoa hover:text-cream",
} as const;

/**
 * Magnetic pill button. The arrow nudges right on hover; the pill itself
 * follows the cursor via the Magnetic wrapper.
 */
export default function Button({
  href,
  children,
  variant = "delft",
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className="inline-block transition-transform duration-300 [transition-timing-function:var(--ease-lux)] group-hover:translate-x-1.5"
      >
        →
      </span>
    </>
  );
  return (
    <Magnetic>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}
