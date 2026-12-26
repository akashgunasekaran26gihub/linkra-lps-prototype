import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { getAuthorizedNavigation } from '../../navigation/navigationPermissions';
import { NavModule, NavSubmodule } from '../../navigation/navigationTypes';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function isSubmoduleActive(
  item: NavSubmodule,
  pathname: string,
  search: string
): boolean {
  const [base, query] = item.path.split('?');

  if (query) {
    if (pathname === base && search === `?${query}`) return true;
  } else {
    if (pathname === base && !search) return true;
  }

  if (item.matchPrefixes) {
    for (const prefix of item.matchPrefixes) {
      if (prefix === '/' && pathname === '/') return true;
      if (prefix !== '/' && pathname.startsWith(prefix)) return true;
    }
  }

  return false;
}

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onCloseMobile,
}) => {
  const {
    currentRole,
    currentUser,
    sidebarCollapsed,
    setSidebarCollapsed,
  } = useAppState();
  const location = useLocation();

  const modules: NavModule[] = useMemo(
    () => getAuthorizedNavigation(currentRole),
    [currentRole]
  );

  const activeModuleId = useMemo(() => {
    for (const mod of modules) {
      if (
        mod.items.some((item) =>
          isSubmoduleActive(item, location.pathname, location.search)
        )
      ) {
        return mod.id;
      }
    }
    return modules[0]?.id ?? 'overview';
  }, [modules, location.pathname, location.search]);

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(
    () => ({ [activeModuleId]: true })
  );

  useEffect(() => {
    setExpandedModules((prev) => {
      if (prev[activeModuleId]) return prev;
      return { ...prev, [activeModuleId]: true };
    });
  }, [activeModuleId]);

  const toggleModule = (moduleId: string) => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
      setExpandedModules((prev) => ({ ...prev, [moduleId]: true }));
      return;
    }
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#172B3A]/50 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen shrink-0 flex-col bg-[#132231] text-white transition-all duration-200 lg:sticky lg:top-0 overflow-hidden ${sidebarCollapsed ? 'lg:w-[70px]' : 'lg:w-60'
          } ${mobileOpen ? 'translate-x-0 w-60' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Brand Header matching Linkra LPS wordmark */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-white/[0.07]">
          <div className="flex items-center gap-2 overflow-hidden">
            {sidebarCollapsed ? (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#D71920] font-bold text-white text-sm">
                L
              </div>
            ) : (
              <div className="flex flex-col leading-none">
                <div className="flex items-start gap-0.5">
                  <span className="text-[22px] font-extrabold tracking-tight text-[#D71920]">
                    Linkra
                  </span>
                  <span className="text-[9px] font-bold text-white/60 mt-0.5">®</span>
                </div>
                <span className="self-end text-[10px] font-bold tracking-[0.22em] text-white/85 -mt-0.5">
                  LPS
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:flex h-7 w-7 items-center justify-center rounded text-white/50 hover:bg-white/10 hover:text-white transition-colors"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Module -> Submodule Navigation */}
        <nav
          className="relative z-10 flex-1 overflow-y-auto px-2.5 py-3 space-y-1"
          aria-label="Main Navigation"
        >
          {modules.map((mod) => {
            const Icon = mod.icon;
            const isModuleActive = mod.id === activeModuleId;
            const isExpanded = Boolean(expandedModules[mod.id]);
            const isAI = mod.id === 'ai-operations';

            // Special clean Dashboard pill when Overview has single Dashboard item
            if (mod.id === 'overview' && mod.items.length === 1) {
              const dashItem = mod.items[0];
              const dashActive = isSubmoduleActive(
                dashItem,
                location.pathname,
                location.search
              );
              return (
                <div key={mod.id} className="mb-2">
                  <NavLink
                    to={dashItem.path}
                    onClick={onCloseMobile}
                    title={sidebarCollapsed ? dashItem.label : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-semibold transition-colors ${dashActive
                      ? 'bg-[#D71920] text-white shadow-sm'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                      } ${sidebarCollapsed ? 'justify-center px-0' : ''}`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!sidebarCollapsed && <span>{dashItem.label}</span>}
                  </NavLink>
                </div>
              );
            }

            return (
              <div
                key={mod.id}
                className={isAI ? 'pt-2.5 mt-2.5 border-t border-white/10' : ''}
              >
                {/* Module Header */}
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  title={sidebarCollapsed ? mod.label : undefined}
                  aria-expanded={!sidebarCollapsed ? isExpanded : undefined}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${isModuleActive
                    ? 'text-white bg-white/[0.07]'
                    : 'text-white/65 hover:bg-white/[0.05] hover:text-white'
                    } ${sidebarCollapsed ? 'justify-center px-0' : ''}`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isModuleActive ? 'text-[#D71920]' : 'text-white/55'
                        }`}
                    />
                    {!sidebarCollapsed && (
                      <span className="truncate text-[11px] font-semibold uppercase tracking-wider">
                        {mod.label}
                      </span>
                    )}
                  </span>
                  {!sidebarCollapsed && (
                    <span className="text-white/40">
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                  )}
                </button>

                {/* Submodules */}
                {!sidebarCollapsed && isExpanded && (
                  <ul className="mt-0.5 mb-1.5 space-y-0.5 pl-3">
                    {mod.items.map((item) => {
                      const active = isSubmoduleActive(
                        item,
                        location.pathname,
                        location.search
                      );
                      return (
                        <li key={item.id}>
                          <NavLink
                            to={item.path}
                            onClick={onCloseMobile}
                            className={`relative flex items-center rounded-lg py-1.5 pl-4 pr-2.5 text-[12.5px] transition-colors ${active
                              ? 'bg-[#D71920] font-semibold text-white shadow-xs'
                              : 'font-normal text-white/65 hover:bg-white/[0.06] hover:text-white'
                              }`}
                          >
                            <span className="truncate">{item.label}</span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom User Profile */}
        <div className="relative z-10 border-t border-white/10 p-3">
          <div
            className={`flex items-center gap-2.5 rounded-lg bg-white/[0.06] p-2 ${sidebarCollapsed ? 'justify-center' : ''
              }`}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
              {currentRole === 'Production Manager'
                ? 'AG'
                : currentUser.avatarInitials}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-white">
                  {currentRole === 'Production Manager'
                    ? 'Akash G'
                    : currentUser.name}
                </p>
                <p className="truncate text-[10.5px] text-white/60">
                  {currentRole}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Subtle decorative red wave motif at bottom-left like reference */}
        <svg
          className="pointer-events-none absolute bottom-0 left-0 w-full h-24 opacity-25"
          viewBox="0 0 240 90"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 72 C60 48, 120 88, 240 58"
            stroke="#D71920"
            strokeWidth="1.2"
          />
          <path
            d="M0 80 C70 55, 135 92, 240 68"
            stroke="#D71920"
            strokeWidth="1"
          />
          <path
            d="M0 87 C80 65, 150 96, 240 78"
            stroke="#D71920"
            strokeWidth="0.8"
          />
        </svg>
      </aside>
    </>
  );
};
