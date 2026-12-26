import React from 'react';

const STATUS_STYLES: Record<string, string> = {
  // Active / In Progress
  'In Progress': 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20',
  Running: 'bg-[#167C80]/10 text-[#167C80] border-[#167C80]/25',
  Active: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Optimal: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  // Completed / Passed
  Completed: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Closed: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Passed: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Pass: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Issued: 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20',
  Approved: 'bg-[#167C80]/10 text-[#167C80] border-[#167C80]/20',
  Scheduled: 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20',
  Assigned: 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20',
  // Warning / Pending
  'QC Pending': 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  Pending: 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  'Pending Approval': 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  'In Review': 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  'Low Stock': 'bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25',
  Rework: 'bg-[#D97706]/15 text-[#B45309] border-[#D97706]/30',
  Paused: 'bg-[#667085]/10 text-[#667085] border-[#667085]/20',
  Idle: 'bg-[#667085]/10 text-[#667085] border-[#667085]/20',
  Draft: 'bg-[#667085]/10 text-[#475467] border-[#667085]/20',
  Planned: 'bg-[#667085]/10 text-[#475467] border-[#667085]/20',
  Inactive: 'bg-[#667085]/10 text-[#667085] border-[#667085]/20',
  // Danger / Delayed / Failed
  Delayed: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  Failed: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  Fail: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  Rejected: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
  Critical: 'bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20',
};

const DOT_STYLES: Record<string, string> = {
  'In Progress': 'bg-[#2563EB]',
  Running: 'bg-[#167C80]',
  Active: 'bg-[#16A34A]',
  Optimal: 'bg-[#16A34A]',
  Completed: 'bg-[#16A34A]',
  Closed: 'bg-[#16A34A]',
  Passed: 'bg-[#16A34A]',
  Pass: 'bg-[#16A34A]',
  Issued: 'bg-[#16A34A]',
  Approved: 'bg-[#167C80]',
  Scheduled: 'bg-[#2563EB]',
  Assigned: 'bg-[#2563EB]',
  'QC Pending': 'bg-[#D97706]',
  Pending: 'bg-[#D97706]',
  'Pending Approval': 'bg-[#D97706]',
  'In Review': 'bg-[#D97706]',
  'Low Stock': 'bg-[#D97706]',
  Rework: 'bg-[#D97706]',
  Delayed: 'bg-[#DC2626]',
  Failed: 'bg-[#DC2626]',
  Fail: 'bg-[#DC2626]',
  Rejected: 'bg-[#DC2626]',
  Critical: 'bg-[#DC2626]',
};

export const StatusBadge: React.FC<{
  status: string;
  showDot?: boolean;
  size?: 'sm' | 'md';
}> = ({ status, showDot = true, size = 'sm' }) => {
  const style =
    STATUS_STYLES[status] ||
    'bg-[#667085]/10 text-[#475467] border-[#667085]/20';
  const dot = DOT_STYLES[status] || 'bg-[#667085]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs'
      } ${style}`}
    >
      {showDot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
      {status}
    </span>
  );
};
