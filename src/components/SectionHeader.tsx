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
      <div className="max-w-2xl min-w-0">
        <div className="flex items-center gap-2.5 mb-3">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#D9531E] shrink-0"
          />
          <p
            className={`text-xs uppercase tracking-[0.18em] font-semibold ${
              isDark ? 'text-[#FAF7F0]/75' : 'text-[#1F6E52]'
            }`}
          >
            {eyebrow}
          </p>
        </div>
        <h2
          className={`font-display text-3xl sm:text-[2.35rem] lg:text-[2.7rem] font-semibold leading-[1.12] tracking-[-0.02em] ${
            isDark ? 'text-white' : 'text-[#141A17]'
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`text-sm sm:text-base leading-[1.68] max-w-md lg:pb-0.5 ${
            isDark ? 'text-[#FAF7F0]/76' : 'text-[#4E5853]'
          }`}
        >
          {description}
        </p>
      )}

      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}
