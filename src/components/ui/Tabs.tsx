import React from 'react';

export interface TabItem {
  key: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (key: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="border-b border-[#E3E8ED]">
      <nav className="-mb-px flex gap-5 overflow-x-auto" aria-label="Tabs">
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              className={`inline-flex items-center gap-2 border-b-2 py-2.5 px-1 text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'border-[#167C80] text-[#172B3A]'
                  : 'border-transparent text-[#667085] hover:border-[#E3E8ED] hover:text-[#17212B]'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? 'bg-[#167C80]/15 text-[#167C80]'
                      : 'bg-[#F6F8FA] text-[#667085]'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
