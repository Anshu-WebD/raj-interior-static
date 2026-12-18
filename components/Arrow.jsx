import Link from "next/link";

export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  );
}

/** Internal routes use next/link; everything else (tel:, wa.me, #) a plain anchor. */
export function SmartLink({ href, ...props }) {
  return href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}

/** The original design's pill button: label plus a round arrow icon. */
export function PillLink({ href, children, variant = "dark", className = "", ...rest }) {
  return (
    <SmartLink href={href} className={`pill pill-${variant} ${className}`} {...rest}>
      <span>{children}</span>
      <span className="pill-icon"><Arrow size={14} /></span>
    </SmartLink>
  );
}

/** Small underlined text link with an arrow. */
export function TextLink({ href, children, light = false, className = "" }) {
  return (
    <SmartLink
      href={href}
      className={`group inline-flex items-center gap-2 border-b pb-0.5 text-sm font-medium transition-colors ${
        light ? "border-white/35 text-white/85 hover:border-white hover:text-white" : "border-ink/25 hover:border-ink"
      } ${className}`}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><Arrow size={12} /></span>
    </SmartLink>
  );
}
