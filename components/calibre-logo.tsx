/**
 * Official CALIBRE logo (gold and silver hexagonal C around a blue hexagon core),
 * from calibre-core docs/brand, converted to WebP without resizing or recolouring.
 * The brand rules ask for a dark tile behind it on light backgrounds, so it
 * always sits on one.
 */
export function CalibreLogo({ size = "small", priority = false }: { size?: "small" | "large"; priority?: boolean }) {
  const large = size === "large";
  return (
    <span className={`calibre-logo-tile calibre-logo-${size}`}>
      <img
        src="/brand/calibre-logo-256.webp"
        srcSet={large ? "/brand/calibre-logo-256.webp 1x, /brand/calibre-logo-512.webp 2x" : undefined}
        alt="CALIBRE logo"
        width={256}
        height={256}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
      />
    </span>
  );
}
