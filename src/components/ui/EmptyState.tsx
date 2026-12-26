import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#E3E8ED] bg-white px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F8FA] text-[#667085]">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-[#17212B]">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-xs text-[#667085]">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};
