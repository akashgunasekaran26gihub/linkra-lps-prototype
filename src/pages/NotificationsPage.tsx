import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Mail, Send, Settings2 } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { Tabs } from '../components/ui/Tabs';
import { NotificationCategory } from '../types/collaboration';

const CATEGORIES: NotificationCategory[] = [
  'All',
  'Mentions',
  'Requests',
  'Tasks',
  'Production',
  'Materials',
  'Quality',
  'Handoffs',
  'Files',
];

export const NotificationsPage: React.FC = () => {
  const {
    collabNotifications,
    markCollabNotificationRead,
    markAllCollabNotificationsRead,
    currentRole,
    notificationChannels,
    updateNotificationChannels,
    sendTestChannelAlert,
  } = useAppState();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<NotificationCategory>('All');
  const [showChannelConfig, setShowChannelConfig] = useState(true);

  const filtered = collabNotifications.filter((n) =>
    activeTab === 'All' ? true : n.category === activeTab
  );

  const inboxSummary =
    currentRole === 'Quality Manager'
      ? [
          'QC Inspection Required — JC-1025',
          'Rework Verification — JC-1027',
          'Defect Report — Defect-01.jpg',
        ]
      : currentRole === 'Store / Materials'
      ? [
          'New Material Request — MR-108',
          'Stock Shortage — Copper Rod 8.0 mm',
          'Approval Required — MR-2026-120',
        ]
      : [
          'Material Request MR-108 Partial Issue',
          'QC Failed — JC-1027 Rework Required',
          'JC-1026 Delayed by 2.4 hours',
        ];

  const toggleTrigger = (
    key: keyof typeof notificationChannels.triggers
  ) => {
    updateNotificationChannels({
      ...notificationChannels,
      triggers: {
        ...notificationChannels.triggers,
        [key]: !notificationChannels.triggers[key],
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications & Delivery Channels"
        subtitle={`Operational alerts, Email & Telegram dispatch rules tailored for ${currentRole}`}
        breadcrumbs={[
          { label: 'Collaboration & Workflow', to: '/communication' },
          { label: 'Notifications' },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowChannelConfig((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3.5 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <Settings2 className="h-3.5 w-3.5 text-[#167C80]" />
              {showChannelConfig ? 'Hide Mail & Telegram' : 'Configure Mail & Telegram'}
            </button>
            <button
              type="button"
              onClick={markAllCollabNotificationsRead}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3.5 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <CheckCheck className="h-3.5 w-3.5 text-[#167C80]" />
              Mark All Read
            </button>
          </div>
        }
      />

      {/* Email & Telegram Notification Channels */}
      {showChannelConfig && (
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#17212B]">
                External Alert Channels (Email &amp; Telegram)
              </h2>
              <p className="text-xs text-[#667085]">
                Automatically dispatch plant issues, delays, QC failures, and updates to Email &amp; Telegram (Prototype simulation)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Email Card */}
            <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA]/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#17212B]">
                      Email Notifications (SMTP)
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      Sends issue digests &amp; critical alerts
                    </p>
                  </div>
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationChannels.emailEnabled}
                    onChange={(e) =>
                      updateNotificationChannels({
                        ...notificationChannels,
                        emailEnabled: e.target.checked,
                      })
                    }
                    className="rounded border-[#CBD5E1] text-[#167C80]"
                  />
                  <span>
                    {notificationChannels.emailEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#667085] mb-1">
                  Recipient Emails
                </label>
                <input
                  type="text"
                  value={notificationChannels.emailRecipients}
                  onChange={(e) =>
                    updateNotificationChannels({
                      ...notificationChannels,
                      emailRecipients: e.target.value,
                    })
                  }
                  className="h-8 w-full rounded-md border border-[#E3E8ED] bg-white px-2.5 text-xs"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!notificationChannels.emailEnabled}
                  onClick={() => sendTestChannelAlert('Email')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E8ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#172B3A] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  Send Test Email
                </button>
              </div>
            </div>

            {/* Telegram Card */}
            <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA]/60 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#167C80]/15 text-[#167C80]">
                    <Send className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#17212B]">
                      Telegram Bot Alerts
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      Instant shop-floor &amp; manager group notifications
                    </p>
                  </div>
                </div>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationChannels.telegramEnabled}
                    onChange={(e) =>
                      updateNotificationChannels({
                        ...notificationChannels,
                        telegramEnabled: e.target.checked,
                      })
                    }
                    className="rounded border-[#CBD5E1] text-[#167C80]"
                  />
                  <span>
                    {notificationChannels.telegramEnabled ? 'Enabled' : 'Disabled'}
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#667085] mb-1">
                  Telegram Bot / Group Channel
                </label>
                <input
                  type="text"
                  value={notificationChannels.telegramTarget}
                  onChange={(e) =>
                    updateNotificationChannels({
                      ...notificationChannels,
                      telegramTarget: e.target.value,
                    })
                  }
                  className="h-8 w-full rounded-md border border-[#E3E8ED] bg-white px-2.5 text-xs font-mono"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!notificationChannels.telegramEnabled}
                  onClick={() => sendTestChannelAlert('Telegram')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E8ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#172B3A] hover:border-[#167C80] hover:text-[#167C80] disabled:opacity-50"
                >
                  <Send className="h-3 w-3" />
                  Send Test Telegram
                </button>
              </div>
            </div>
          </div>

          {/* Trigger Rules */}
          <div className="border-t border-[#E3E8ED] pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#667085] mb-2">
              Events Sent to Mail &amp; Telegram
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              {(
                [
                  { key: 'delays', label: 'Job Delays' },
                  { key: 'qcFailures', label: 'QC Failures & Rework' },
                  { key: 'materialShortages', label: 'Material Shortages' },
                  { key: 'requests', label: 'Department Requests' },
                  { key: 'handoffs', label: 'Department Handoffs' },
                  { key: 'mentions', label: '@Mentions' },
                ] as const
              ).map((trig) => (
                <label
                  key={trig.key}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E8ED] bg-[#F6F8FA] px-2.5 py-1.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={notificationChannels.triggers[trig.key]}
                    onChange={() => toggleTrigger(trig.key)}
                    className="rounded border-[#CBD5E1] text-[#167C80]"
                  />
                  <span>{trig.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Role-based Department Inbox Summary */}
      <div className="rounded-xl border border-[#167C80]/25 bg-[#167C80]/[0.05] p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#172B3A] mb-2">
          {currentRole} Inbox Highlights
        </p>
        <div className="flex flex-wrap gap-2">
          {inboxSummary.map((item) => (
            <span
              key={item}
              className="rounded-md border border-[#E3E8ED] bg-white px-3 py-1.5 text-xs font-medium text-[#17212B]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={(k) => setActiveTab(k as NotificationCategory)}
        tabs={CATEGORIES.map((cat) => ({
          key: cat,
          label: cat,
          count:
            cat === 'All'
              ? collabNotifications.length
              : collabNotifications.filter((n) => n.category === cat).length,
        }))}
      />

      <div className="divide-y divide-[#E3E8ED] overflow-hidden rounded-xl border border-[#E3E8ED] bg-white">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#667085]">
            No notifications in {activeTab}.
          </p>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markCollabNotificationRead(n.id);
                navigate(n.linkTo);
              }}
              className={`flex cursor-pointer items-start justify-between gap-4 p-4 transition-colors hover:bg-[#F6F8FA] ${
                !n.read ? 'bg-[#167C80]/[0.03]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FA] border border-[#E3E8ED]">
                  <Bell className="h-4 w-4 text-[#167C80]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#F6F8FA] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#172B3A] border border-[#E3E8ED]">
                      {n.category}
                    </span>
                    <p className="text-sm font-semibold text-[#17212B]">
                      {n.title}
                    </p>
                    {n.relatedRecord && (
                      <span className="font-mono text-xs font-semibold text-[#167C80]">
                        {n.relatedRecord}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#667085]">{n.message}</p>
                  {n.channels && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {n.channels.includes('Email') && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                          <Mail className="h-3 w-3" />
                          Mail Sent
                        </span>
                      )}
                      {n.channels.includes('Telegram') && (
                        <span className="inline-flex items-center gap-1 rounded bg-[#167C80]/10 px-2 py-0.5 text-[10px] font-semibold text-[#167C80]">
                          <Send className="h-3 w-3" />
                          Telegram Sent
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-[#667085]">{n.timestamp}</span>
                {!n.read && (
                  <span className="h-2 w-2 rounded-full bg-[#D71920]" />
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
