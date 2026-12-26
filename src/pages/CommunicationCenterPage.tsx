import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Plus,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { SearchBar } from '../components/ui/FilterBar';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';
import { Modal } from '../components/ui/Modal';
import { DepartmentName } from '../types/collaboration';

export const CommunicationCenterPage: React.FC = () => {
  const {
    conversations,
    markConversationRead,
    departmentRequests,
    handoffs,
    tasks,
    sharedFiles,
    collabActivities,
    sendMessage,
  } = useAppState();
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState(conversations[0]?.id || '');
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [newConvOpen, setNewConvOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState<DepartmentName>('Production');
  const [newRecord, setNewRecord] = useState('JC-1026');
  const [newBody, setNewBody] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return conversations.filter((c) => {
      if (deptFilter !== 'All' && c.department !== deptFilter) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.lastMessage.toLowerCase().includes(q) &&
        !(c.relatedRecordId || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [conversations, search, deptFilter]);

  const activeConv =
    conversations.find((c) => c.id === selectedId) || filtered[0] || conversations[0];

  const openRequests = departmentRequests.filter(
    (r) => r.status !== 'Completed' && r.status !== 'Cancelled'
  ).length;
  const pendingHandoffs = handoffs.filter(
    (h) => h.status === 'Pending' || h.status === 'Accepted'
  ).length;
  const openTasks = tasks.filter((t) => t.status !== 'Completed').length;
  const unreadMsgs = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const handleStartNew = () => {
    if (!newBody.trim()) return;
    sendMessage({
      conversationId: activeConv?.id,
      relatedRecordId: newRecord || undefined,
      body: newTitle ? `[${newTitle}] ${newBody}` : newBody,
    });
    setNewConvOpen(false);
    setNewTitle('');
    setNewBody('');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Communication Center"
        subtitle="Departmental coordination tied directly to Job Cards, Material Requests, and QC Inspections"
        breadcrumbs={[
          { label: 'Collaboration & Workflow' },
          { label: 'Communication Center' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setNewConvOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            New Conversation
          </button>
        }
      />

      {/* Collaboration Summary Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'My Open Requests', value: openRequests, to: '/communication/requests' },
          { label: 'Pending Handoffs', value: pendingHandoffs, to: '/communication/handoffs' },
          { label: 'My Tasks', value: openTasks, to: '/communication/tasks' },
          { label: 'Unread Messages', value: unreadMsgs, to: '/communication' },
          { label: 'Files Shared Today', value: sharedFiles.length, to: '/communication/files' },
          { label: 'Pending Dept Actions', value: openRequests + pendingHandoffs, to: '/communication/notifications' },
        ].map((stat) => (
          <div
            key={stat.label}
            onClick={() => navigate(stat.to)}
            className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-3.5 hover:border-[#167C80]/50 transition-colors"
          >
            <p className="text-[11px] font-medium text-[#667085]">{stat.label}</p>
            <p className="mt-1 text-xl font-bold text-[#17212B]">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Split-pane Communication Center */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Conversations List */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-3.5 lg:col-span-4 flex flex-col">
          <div className="space-y-2.5 pb-3 border-b border-[#E3E8ED]">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search conversations, JC-1026, MR-108..."
            />
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Production', 'Quality', 'Store', 'Maintenance'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDeptFilter(d)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    deptFilter === d
                      ? 'bg-[#172B3A] text-white'
                      : 'bg-[#F6F8FA] text-[#667085] hover:text-[#17212B]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2.5 space-y-1.5 max-h-[500px] overflow-y-auto">
            {filtered.map((conv) => {
              const active = activeConv?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(conv.id);
                    markConversationRead(conv.id);
                  }}
                  className={`w-full rounded-lg border p-3 text-left transition-all ${
                    active
                      ? 'border-[#167C80] bg-[#167C80]/[0.06]'
                      : 'border-transparent hover:bg-[#F6F8FA]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#17212B] line-clamp-1">
                      {conv.title}
                    </span>
                    <span className="shrink-0 text-[10px] text-[#667085]">
                      {conv.lastTimestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#667085] line-clamp-1">
                    {conv.lastMessage}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="rounded bg-[#F6F8FA] px-1.5 py-0.5 text-[10px] font-medium text-[#172B3A] border border-[#E3E8ED]">
                      {conv.relatedRecordId || conv.department}
                    </span>
                    {conv.unreadCount > 0 && (
                      <span className="rounded-full bg-[#D71920] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Conversation Thread */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 lg:col-span-8 flex flex-col justify-between">
          {activeConv ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E3E8ED] pb-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[#167C80]" />
                    <h2 className="text-base font-semibold text-[#17212B]">
                      {activeConv.title}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-[#667085]">
                    {activeConv.department} · Participants:{' '}
                    {activeConv.participants.join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <PriorityBadge priority={activeConv.priority} />
                  {activeConv.relatedRecordLink && (
                    <button
                      type="button"
                      onClick={() => navigate(activeConv.relatedRecordLink!)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] px-2.5 py-1 text-xs font-semibold text-[#172B3A] hover:border-[#167C80]"
                    >
                      Open {activeConv.relatedRecordId}
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>

              <ContextualDiscussion
                relatedRecordId={activeConv.relatedRecordId || activeConv.department}
                relatedRecordLink={activeConv.relatedRecordLink}
                conversationId={activeConv.id}
              />
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-[#667085]">
              Select a conversation to view messages.
            </p>
          )}
        </div>
      </div>

      {/* Recent Department Activity */}
      <div className="rounded-xl border border-[#E3E8ED] bg-white p-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085] mb-3">
          Recent Department Activity
        </h3>
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {collabActivities.slice(0, 4).map((act) => (
            <div
              key={act.id}
              className="flex items-center justify-between rounded-lg border border-[#E3E8ED] bg-[#F6F8FA]/50 px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-[#172B3A]">
                  {act.fromDepartment}
                </span>
                {act.toDepartment && (
                  <>
                    <ArrowRight className="h-3 w-3 text-[#167C80]" />
                    <span className="font-semibold text-[#167C80]">
                      {act.toDepartment}
                    </span>
                  </>
                )}
                <span className="truncate text-[#667085]">· {act.summary}</span>
              </div>
              <span className="shrink-0 text-[11px] text-[#667085]">
                {act.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={newConvOpen}
        onClose={() => setNewConvOpen(false)}
        title="New Operational Message"
        footer={
          <>
            <button
              type="button"
              onClick={() => setNewConvOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleStartNew}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Post Message
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Department
              </label>
              <select
                value={newDept}
                onChange={(e) => setNewDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                {['Production', 'Quality', 'Store', 'Maintenance'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Related Record
              </label>
              <input
                type="text"
                value={newRecord}
                onChange={(e) => setNewRecord(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Subject
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Urgent material shortage"
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Message
            </label>
            <textarea
              rows={3}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              className="w-full rounded-md border border-[#E3E8ED] p-3 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
