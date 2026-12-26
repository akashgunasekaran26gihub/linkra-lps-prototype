import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}) => {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white pl-9 pr-8 text-sm text-[#17212B] placeholder:text-[#667085] focus:border-[#167C80] focus:outline-none focus:ring-2 focus:ring-[#167C80]/15"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#17212B]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};

interface FilterOption {
  label: string;
  value: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (val: string) => void;
}

interface FilterBarProps {
  search?: {
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
  };
  filters?: FilterConfig[];
  onReset?: () => void;
  rightSlot?: React.ReactNode;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  search,
  filters = [],
  onReset,
  rightSlot,
}) => {
  const hasActiveFilters =
    (search && search.value.length > 0) ||
    filters.some((f) => f.value !== 'All' && f.value !== '');

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] bg-white p-3">
      <div className="flex flex-1 flex-wrap items-center gap-2.5">
        {search && (
          <SearchBar
            value={search.value}
            onChange={search.onChange}
            placeholder={search.placeholder}
            className="w-full sm:w-64"
          />
        )}
        {filters.map((f) => (
          <select
            key={f.key}
            value={f.value}
            onChange={(e) => f.onChange(e.target.value)}
            aria-label={f.label}
            className="h-9 rounded-md border border-[#E3E8ED] bg-[#F6F8FA] px-2.5 text-xs font-medium text-[#17212B] focus:border-[#167C80] focus:outline-none"
          >
            <option value="All">{f.label}: All</option>
            {f.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}
        {hasActiveFilters && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="h-9 rounded-md px-2.5 text-xs font-medium text-[#667085] hover:bg-[#F6F8FA] hover:text-[#17212B]"
          >
            Reset
          </button>
        )}
      </div>
      {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
    </div>
  );
};
