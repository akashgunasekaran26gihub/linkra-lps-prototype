import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, AlertTriangle, ClipboardCheck, Boxes, Clock, Mail, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../../context/AppStateContext';

export const NotificationPanel: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    notificationChannels,
  } = useAppState();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const iconForType = (type: string) => {
    switch (type) {
      case 'qc':
        return <ClipboardCheck className="h-4 w-4 text-[#D97706]" />;
      case 'material':
        return <Boxes className="h-4 w-4 text-[#DC2626]" />;
      case 'delay':
        return <AlertTriangle className="h-4 w-4 text-[#DC2626]" />;
      default:
        return <Clock className="h-4 w-4 text-[#167C80]" />;
    }
  };

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3E8ED] bg-white text-[#667085] hover:bg-[#F6F8FA] hover:text-[#17212B] transition-colors"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D71920] px-1 text-[10px] font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-[#E3E8ED] bg-white shadow-xl z-50">
          <div className="flex items-center justify-between border-b border-[#E3E8ED] px-4 py-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#17212B]">Notifications</h3>
              {unreadCount > 0 && (
                <span className="rounded-full bg-[#D71920]/10 px-2 py-0.5 text-[11px] font-semibold text-[#D71920]">
                  {unreadCount} new
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#167C80] hover:underline"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </button>
          </div>

          <div className="max-h-80 divide-y divide-[#E3E8ED] overflow-y-auto">
            {notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  markNotificationRead(n.id);
                  setOpen(false);
                  navigate(n.linkTo);
                }}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F6F8FA] ${!n.read ? 'bg-[#167C80]/[0.03]' : ''
                  }`}
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FA] border border-[#E3E8ED]">
                  {iconForType(n.type)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#17212B]">
                      {n.title}
                    </p>
                    <span className="text-[11px] text-[#667085] whitespace-nowrap">
                      {n.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#667085]">{n.message}</p>
                </div>
                {!n.read && (
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#D71920]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[#E3E8ED] bg-[#F6F8FA] px-4 py-2.5 rounded-b-xl">
            <div className="flex items-center gap-2 text-[11px] text-[#667085]">
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3 w-3 text-[#2563EB]" />
                {notificationChannels.emailEnabled ? 'Mail On' : 'Mail Off'}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Send className="h-3 w-3 text-[#167C80]" />
                {notificationChannels.telegramEnabled ? 'Telegram On' : 'Telegram Off'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate('/communication/notifications');
              }}
              className="text-xs font-semibold text-[#167C80] hover:underline"
            >
              Configure →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
