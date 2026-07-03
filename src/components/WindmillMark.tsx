/**
 * Dutch windmill mark — four sails on a cap, drawn as a single-color glyph.
 * `spin` rotates only the sail group around the hub.
 */
export default function WindmillMark({
  className = "",
  spin = false,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <g
        className={spin ? "animate-spin-slow" : undefined}
        style={{ transformOrigin: "32px 26px" }}
      >
        <path
          d="M32 26 30.5 8.5c-.1-1.4 1-2.5 2.3-2.2l6.2 1.4c1.2.3 1.8 1.7 1.1 2.8L32 26Z"
          fill="currentColor"
        />
        <path
          d="M32 26l17.5-1.5c1.4-.1 2.5 1 2.2 2.3l-1.4 6.2c-.3 1.2-1.7 1.8-2.8 1.1L32 26Z"
          fill="currentColor"
        />
        <path
          d="M32 26l1.5 17.5c.1 1.4-1 2.5-2.3 2.2l-6.2-1.4c-1.2-.3-1.8-1.7-1.1-2.8L32 26Z"
          fill="currentColor"
        />
        <path
          d="M32 26 14.5 27.5c-1.4.1-2.5-1-2.2-2.3l1.4-6.2c.3-1.2 1.7-1.8 2.8-1.1L32 26Z"
          fill="currentColor"
        />
        <circle cx="32" cy="26" r="3.2" fill="currentColor" />
      </g>
      <path
        d="M26 36h12l3.5 20a2 2 0 0 1-2 2.4h-15a2 2 0 0 1-2-2.4L26 36Z"
        fill="currentColor"
        opacity="0.9"
      />
      <rect x="29.5" y="47" width="5" height="8" rx="2.5" fill="var(--color-cream, #faf5ea)" opacity="0.9" />
    </svg>
  );
}
