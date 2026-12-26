import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: 'teal' | 'navy' | 'red' | 'success' | 'warning' | 'danger';
  showLabel?: boolean;
  height?: 'sm' | 'md' | 'lg';
}

const COLOR_MAP = {
  teal: 'bg-[#167C80]',
  navy: 'bg-[#172B3A]',
  red: 'bg-[#D71920]',
  success: 'bg-[#16A34A]',
  warning: 'bg-[#D97706]',
  danger: 'bg-[#DC2626]',
};

const HEIGHT_MAP = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = 'teal',
  showLabel = false,
  height = 'md',
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className="flex items-center gap-2.5 w-full">
      <div
        className={`flex-1 overflow-hidden rounded-full bg-[#E3E8ED]/80 ${HEIGHT_MAP[height]}`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${COLOR_MAP[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-9 text-right font-mono text-xs font-medium text-[#17212B]">
          {pct}%
        </span>
      )}
    </div>
  );
};
