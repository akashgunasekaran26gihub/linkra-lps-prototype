import React from 'react';
import { HelpCircle, Menu, Search } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { NotificationPanel } from './NotificationPanel';
import { RoleSwitcher } from './RoleSwitcher';

interface TopbarProps {
  onOpenMobileMenu: () => void;
  onOpenHelp: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  onOpenMobileMenu,
  onOpenHelp,
}) => {
  const { currentRole, currentUser, setGlobalSearchOpen } = useAppState();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#E3E8ED] bg-white px-4 sm:px-6">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3E8ED] text-[#17212B] hover:bg-[#F6F8FA] lg:hidden"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        {/* Pill Search Bar matching reference */}
        <button
          type="button"
          onClick={() => setGlobalSearchOpen(true)}
          className="flex h-9 w-full max-w-md items-center justify-between gap-2 rounded-full border border-[#E3E8ED] bg-[#F6F8FA] px-4 text-left text-xs text-[#667085] hover:border-[#167C80]/40 hover:bg-white transition-colors"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
            <span className="truncate">
              Search anything... (e.g. JC-1024, AVS 2.5, Customer)
            </span>
          </span>
          <kbd className="hidden sm:inline-flex shrink-0 items-center rounded border border-[#E3E8ED] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#667085]">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        <RoleSwitcher />

        <NotificationPanel />

        <button
          type="button"
          onClick={onOpenHelp}
          aria-label="Help"
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-[#E3E8ED] bg-white text-[#667085] hover:bg-[#F6F8FA] hover:text-[#17212B] transition-colors"
        >
          <HelpCircle className="h-4 w-4" />
        </button>

        <div className="hidden md:flex items-center gap-2.5 pl-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white shadow-xs">
            {currentRole === 'Production Manager' ? 'AG' : currentUser.avatarInitials}
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-[#17212B]">
              {currentRole === 'Production Manager' ? 'Akash G' : currentUser.name}
            </p>
            <p className="text-[11px] text-[#667085]">{currentRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
