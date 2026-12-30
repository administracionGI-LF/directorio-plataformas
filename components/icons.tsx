interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function LungFungIcon({ size = 20, color = "currentColor", strokeWidth = 1.7 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    >
      <line x1="7" y1="2" x2="7" y2="10" />
      <line x1="10" y1="2" x2="10" y2="10" />
      <line x1="13" y1="2" x2="13" y2="10" />
      <line x1="10" y1="10" x2="10" y2="22" />
      <line x1="18" y1="2" x2="18" y2="14" />
      <line x1="18" y1="14" x2="18" y2="22" />
      <rect
        x="16.4"
        y="10.6"
        width="3.2"
        height="3.2"
        fill={color}
        stroke="none"
        transform="rotate(45 18 12)"
      />
    </svg>
  );
}

export function GoldenIcon({ size = 20, color = "currentColor", strokeWidth = 1.7 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="8" cy="8" r="1.4" fill={color} stroke="none" />
      <circle cx="16" cy="8" r="1.4" fill={color} stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill={color} stroke="none" />
      <circle cx="8" cy="16" r="1.4" fill={color} stroke="none" />
      <circle cx="16" cy="16" r="1.4" fill={color} stroke="none" />
    </svg>
  );
}

export function CoinIcon({ size = 20, color = "currentColor" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.6}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 8.5v7M10 10h3.2a1.3 1.3 0 0 1 0 2.6H10.8a1.3 1.3 0 0 0 0 2.6H14" strokeLinecap="round" />
    </svg>
  );
}

export function BowlIcon({ size = 20, color = "currentColor" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round">
      <path d="M3.5 11h17a7.5 7 0 0 1-17 0Z" />
      <path d="M7 11c0-2.5 1.5-5 2-6M12 11c0-2.8 .6-5.4 1-7M17 11c0-2.5-1.5-5-2-6" />
    </svg>
  );
}

export function SlotPalaceIcon({ size = 20, color = "currentColor", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <line x1="9" y1="4" x2="9" y2="20" />
      <line x1="15" y1="4" x2="15" y2="20" />
      <circle cx="6" cy="9" r="1" fill={color} stroke="none" />
      <circle cx="12" cy="9" r="1" fill={color} stroke="none" />
      <circle cx="18" cy="9" r="1" fill={color} stroke="none" />
    </svg>
  );
}

export function BetaraIcon({ size = 20, color = "currentColor", strokeWidth = 1.8 }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5v7l6-3.5-6-3.5Z" fill={color} stroke="none" />
    </svg>
  );
}

const BRAND_ICONS = {
  lungfung: LungFungIcon,
  golden: GoldenIcon,
  slotpalace: SlotPalaceIcon,
  betara: BetaraIcon,
} as const;

export function BrandIcon({
  brand,
  size,
  color,
  strokeWidth,
}: {
  brand: keyof typeof BRAND_ICONS;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const Icon = BRAND_ICONS[brand];
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}

export function EyeIcon({ size = 16, color = "currentColor" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function EyeOffIcon({ size = 16, color = "currentColor" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3l18 18" />
      <path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c7 0 10.5 7 10.5 7a13.6 13.6 0 0 1-3.1 3.9M6.6 6.6C3.4 8.6 1.5 12 1.5 12S5 19 12 19a10.6 10.6 0 0 0 5.4-1.5" />
      <path d="M9.9 10a3 3 0 0 0 4.1 4.1" />
    </svg>
  );
}
