import React from 'react';
import { ActivityEntry } from '../../types/lps';

export const Timeline: React.FC<{ items: ActivityEntry[] }> = ({ items }) => {
  if (items.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-[#667085]">
        No activity recorded yet.
      </p>
    );
  }

  return (
    <div className="relative space-y-4 pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-[#E3E8ED]">
      {items.map((item) => (
        <div key={item.id} className="relative">
          <span className="absolute -left-[19px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#167C80] ring-1 ring-[#167C80]/30" />
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-[#17212B]">{item.summary}</p>
            <span className="text-xs text-[#667085] whitespace-nowrap">
              {item.timestamp}
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#667085]">
            <span className="rounded bg-[#F6F8FA] px-1.5 py-0.5 font-medium text-[#172B3A] border border-[#E3E8ED]">
              {item.entity} · {item.entityId}
            </span>
            <span>{item.action}</span>
            {item.previousValue && item.newValue && (
              <span className="font-mono text-[11px]">
                {item.previousValue} → {item.newValue}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
