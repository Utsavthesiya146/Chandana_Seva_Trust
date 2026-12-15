import { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  theme?: 'light' | 'dark';
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  theme = 'light',
  rightSlot,
  className = '',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 ${className}`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-3">
          <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#D6B56D] shrink-0" />
          <p
            className={`text-xs uppercase tracking-[0.18em] font-semibold ${
              isDark ? 'text-[#D6B56D]' : 'text-[#145B43]'
            }`}
          >
            {eyebrow}
          </p>
        </div>
        <h2
          className={`font-display text-3xl sm:text-[2.25rem] lg:text-[2.6rem] font-semibold leading-[1.15] tracking-[-0.015em] ${
            isDark ? 'text-white' : 'text-[#092F25]'
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`text-sm sm:text-base leading-relaxed max-w-md lg:pb-0.5 ${
            isDark ? 'text-[#FAF8F1]/80' : 'text-[#092F25]/76'
          }`}
        >
          {description}
        </p>
      )}

      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}

