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
      className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14 ${className}`}
    >
      <div className="max-w-3xl min-w-0">
        <div className="flex items-center gap-3 mb-3.5">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#D94F1E] shrink-0"
          />
          <p
            className={`text-xs uppercase tracking-[0.2em] font-semibold ${
              isDark ? 'text-[#F7F4EE]/72' : 'text-[#1B4D3E]'
            }`}
          >
            {eyebrow}
          </p>
        </div>
        <h2
          className={`font-display text-[2rem] sm:text-[2.65rem] lg:text-[3.1rem] font-bold leading-[1.06] tracking-[-0.025em] ${
            isDark ? 'text-[#F7F4EE]' : 'text-[#111312]'
          }`}
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          className={`text-sm sm:text-base leading-[1.7] max-w-md lg:pb-1 ${
            isDark ? 'text-[#F7F4EE]/74' : 'text-[#525754]'
          }`}
        >
          {description}
        </p>
      )}

      {rightSlot && <div className="min-w-0 max-w-full">{rightSlot}</div>}
    </div>
  );
}
