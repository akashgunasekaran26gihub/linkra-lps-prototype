import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Shield } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { ROLES } from '../../mock/roles';
import { RoleKey } from '../../types/lps';

export const RoleSwitcher: React.FC = () => {
  const { currentRole, setCurrentRole, showToast } = useAppState();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSelect = (role: RoleKey) => {
    setCurrentRole(role);
    setOpen(false);
    showToast(`Switched demo view to ${role}`);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border border-[#167C80]/30 bg-[#167C80]/10 px-3 py-1.5 text-xs font-semibold text-[#172B3A] hover:bg-[#167C80]/15 transition-colors"
      >
        <Shield className="h-3.5 w-3.5 text-[#167C80]" />
        <span className="hidden sm:inline text-[#667085] font-medium">Demo Role:</span>
        <span className="text-[#172B3A]">{currentRole}</span>
        <ChevronDown className="h-3.5 w-3.5 text-[#667085]" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E3E8ED] bg-white p-1.5 shadow-xl z-50">
          <div className="px-3 py-2 border-b border-[#E3E8ED] mb-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
              Switch Demo Perspective
            </p>
            <p className="text-[11px] text-[#667085]">
              Sidebar & actions adapt to selected role
            </p>
          </div>
          {ROLES.map((r) => {
            const active = r.key === currentRole;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => handleSelect(r.key)}
                className={`flex w-full flex-col rounded-lg px-3 py-2 text-left transition-colors ${active
                  ? 'bg-[#172B3A] text-white'
                  : 'hover:bg-[#F6F8FA] text-[#17212B]'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{r.key}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${active
                      ? 'bg-white/15 text-white'
                      : 'bg-[#F6F8FA] text-[#667085]'
                      }`}
                  >
                    {r.scope}
                  </span>
                </div>
                <span
                  className={`mt-0.5 text-[11px] ${active ? 'text-white/75' : 'text-[#667085]'
                    }`}
                >
                  {r.primaryFocus}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
