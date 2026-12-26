import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendTone?: 'positive' | 'warning' | 'danger' | 'neutral';
  icon?: LucideIcon;
  onClick?: () => void;
}

const TONE_MAP = {
  positive: 'text-[#16A34A] bg-[#16A34A]/10',
  warning: 'text-[#D97706] bg-[#D97706]/10',
  danger: 'text-[#DC2626] bg-[#DC2626]/10',
  neutral: 'text-[#167C80] bg-[#167C80]/10',
};

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendTone = 'neutral',
  icon: Icon,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-lg border border-[#E3E8ED] bg-white p-5 transition-all ${
        onClick
          ? 'cursor-pointer hover:border-[#167C80]/40 hover:shadow-sm'
          : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#667085] uppercase">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-[#17212B]">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F8FA] text-[#172B3A] border border-[#E3E8ED]">
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="mt-3 flex items-center gap-2">
          {trend && (
            <span
              className={`inline-flex items-center rounded px-1.5 py-0.5 text-xs font-semibold ${TONE_MAP[trendTone]}`}
            >
              {trend}
            </span>
          )}
          {subtitle && (
            <span className="text-xs text-[#667085]">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  );
};
