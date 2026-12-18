/*
  RDS Buildtech logo.
  The mark is a building frame (two columns, a floor slab and a base)
  with the roof slab in the bronze accent, a nod to grey-structure work.
*/
export function LogoMark({ size = 36, light = false }) {
  const bg = light ? "#ffffff" : "#111111";
  const fg = light ? "#111111" : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="9" fill={bg} />
      <rect x="8" y="9" width="24" height="4" rx="1" fill="#9a7650" />
      <rect x="11" y="13" width="3.5" height="16" fill={fg} />
      <rect x="25.5" y="13" width="3.5" height="16" fill={fg} />
      <rect x="8" y="19.5" width="24" height="3" rx="0.5" fill={fg} />
      <rect x="6" y="28" width="28" height="3.5" rx="1" fill={fg} />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <span className={`flex items-center gap-2.5 text-[15px] tracking-[-0.01em] ${light ? "text-white" : "text-ink"}`}>
      <LogoMark light={light} />
      <span>
        <b className="font-bold">RDS</b> Buildtech
      </span>
    </span>
  );
}
