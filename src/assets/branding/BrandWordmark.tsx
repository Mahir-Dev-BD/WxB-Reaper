import { BRAND_CONFIG } from './brandConfig';

interface BrandWordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Typographic placeholder wordmark for WxB Reaper ("WxB REAPER").
 * Automatically renders `BRAND_CONFIG.logoAssets.primaryWordmarkUrl` once official artwork is supplied.
 */
export function BrandWordmark({ className = '', size = 'md' }: BrandWordmarkProps) {
  if (BRAND_CONFIG.logoAssets.primaryWordmarkUrl) {
    const heightClass =
      size === 'sm' ? 'h-5' : size === 'lg' ? 'h-10' : 'h-7';
    return (
      <img
        src={BRAND_CONFIG.logoAssets.primaryWordmarkUrl}
        alt={BRAND_CONFIG.logoAssets.alt}
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none ${className}`}
      />
    );
  }

  const sizeClass =
    size === 'sm'
      ? 'text-lg tracking-[0.06em]'
      : size === 'lg'
        ? 'text-4xl sm:text-5xl tracking-[0.05em]'
        : 'text-xl sm:text-2xl tracking-[0.06em]';

  return (
    <span
      className={`font-display inline-flex items-baseline gap-1.5 font-extrabold leading-none text-[#F2F2F0] whitespace-nowrap shrink-0 select-none ${sizeClass} ${className}`}
    >
      <span className="text-[#C81E2B] tracking-[0.04em]">
        {BRAND_CONFIG.prefixMark}
      </span>
      <span>{BRAND_CONFIG.primaryMark}</span>
    </span>
  );
}
