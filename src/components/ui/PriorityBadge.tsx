import React from 'react';
import { PriorityLevel } from '../../types/lps';

const PRIORITY_STYLES: Record<PriorityLevel, string> = {
  Critical: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/25',
  High: 'bg-[#D71920]/10 text-[#D71920] border-[#D71920]/20',
  Medium: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20',
  Low: 'bg-[#667085]/10 text-[#667085] border-[#667085]/20',
};

export const PriorityBadge: React.FC<{ priority: PriorityLevel }> = ({
  priority,
}) => {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${PRIORITY_STYLES[priority]}`}
    >
      {priority}
    </span>
  );
};
