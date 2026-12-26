import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { Modal } from '../components/ui/Modal';
import { DepartmentName } from '../types/collaboration';
import { PriorityLevel } from '../types/lps';

export const HandoffsPage: React.FC = () => {
  const { handoffs, createHandoff, updateHandoffStatus, currentUser } = useAppState();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);

  const [relatedRecord, setRelatedRecord] = useState('JC-1024');
  const [fromDept, setFromDept] = useState<DepartmentName>('Production');
  const [toDept, setToDept] = useState<DepartmentName>('Quality');
  const [toUser, setToUser] = useState('Kumaravel S');
  const [reason, setReason] = useState('Production Completed — Ready for QC');
  const [instructions, setInstructions] = useState('');
  const [priority, setPriority] = useState<PriorityLevel>('High');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return handoffs.filter((h) => {
      if (statusFilter !== 'All' && h.status !== statusFilter) return false;
      if (
        q &&
        !h.handoffNumber.toLowerCase().includes(q) &&
        !h.relatedRecord.toLowerCase().includes(q) &&
        !h.reason.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [handoffs, search, statusFilter]);

  const handleCreate = () => {
    createHandoff({
      relatedRecord,
      fromDepartment: fromDept,
      fromUser: currentUser.name,
      toDepartment: toDept,
      toUser,
      currentOwner: `${toUser} (${toDept})`,
      previousOwner: `${currentUser.name} (${fromDept})`,
      nextAction: `Accept handoff and begin ${toDept} verification`,
      reason,
      instructions: instructions || 'Standard department handoff procedure.',
      attachments: [],
      priority,
      status: 'Pending',
    });
    setCreateOpen(false);
    setInstructions('');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Department Handoffs"
        subtitle="Track responsibility transfers between Production, Quality, and Store"
        breadcrumbs={[
          { label: 'Collaboration & Workflow', to: '/communication' },
          { label: 'Handoffs' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Create Handoff
          </button>
        }
      />

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search Handoff #, JC-1026, reason...',
        }}
        filters={[
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              'Pending',
              'Accepted',
              'In Progress',
              'Completed',
              'Rejected',
              'Returned',
            ].map((s) => ({ label: s, value: s })),
          },
        ]}
        onReset={() => {
          setSearch('');
          setStatusFilter('All');
        }}
      />

      <div className="space-y-3.5">
        {filtered.map((ho) => (
          <div
            key={ho.id}
            className="rounded-xl border border-[#E3E8ED] bg-white p-5 space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#172B3A]">
                    {ho.handoffNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => ho.relatedLink && navigate(ho.relatedLink)}
                    className="rounded bg-[#F6F8FA] px-2 py-0.5 font-mono text-xs font-semibold text-[#167C80] border border-[#E3E8ED] hover:border-[#167C80]"
                  >
                    {ho.relatedRecord}
                  </button>
                  <StatusBadge status={ho.status} />
                  <PriorityBadge priority={ho.priority} />
                </div>
                <h3 className="mt-2 text-sm font-semibold text-[#17212B]">
                  {ho.reason}
                </h3>
                <p className="mt-1 text-xs text-[#667085]">{ho.instructions}</p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="rounded-md bg-[#F6F8FA] px-2.5 py-1 text-[#172B3A] border border-[#E3E8ED]">
                  {ho.fromDepartment}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#167C80]" />
                <span className="rounded-md bg-[#167C80]/10 px-2.5 py-1 text-[#167C80] border border-[#167C80]/25">
                  {ho.toDepartment}
                </span>
              </div>
            </div>

            {/* Ownership & Next Action Strip */}
            <div className="grid grid-cols-1 gap-3 rounded-lg border border-[#E3E8ED] bg-[#F6F8FA]/70 p-3 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[11px] text-[#667085]">Current Owner</p>
                <p className="font-semibold text-[#17212B]">{ho.currentOwner}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#667085]">Previous Owner</p>
                <p className="font-medium text-[#667085]">{ho.previousOwner}</p>
              </div>
              <div>
                <p className="text-[11px] text-[#667085]">Next Action</p>
                <p className="font-semibold text-[#167C80]">{ho.nextAction}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8ED] pt-3 text-xs">
              <span className="text-[#667085]">
                Created: {ho.createdAt}
                {ho.acceptedAt ? ` · Accepted: ${ho.acceptedAt}` : ''}
                {ho.completedAt ? ` · Completed: ${ho.completedAt}` : ''}
              </span>

              <div className="flex flex-wrap gap-2">
                {ho.status === 'Pending' && (
                  <button
                    type="button"
                    onClick={() => updateHandoffStatus(ho.id, 'Accepted')}
                    className="rounded-lg bg-[#167C80] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#12666A]"
                  >
                    Accept Handoff
                  </button>
                )}
                {(ho.status === 'Accepted' || ho.status === 'In Progress') && (
                  <button
                    type="button"
                    onClick={() => updateHandoffStatus(ho.id, 'Completed')}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Complete Handoff
                  </button>
                )}
                {ho.status !== 'Completed' && ho.status !== 'Returned' && (
                  <button
                    type="button"
                    onClick={() => updateHandoffStatus(ho.id, 'Returned')}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DC2626]/30 px-3 py-1.5 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Return / Reject
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Department Handoff"
        footer={
          <>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Transfer Ownership
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Related Record
              </label>
              <input
                type="text"
                value={relatedRecord}
                onChange={(e) => setRelatedRecord(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                From Department
              </label>
              <select
                value={fromDept}
                onChange={(e) => setFromDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                {['Production', 'Quality', 'Store'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                To Department
              </label>
              <select
                value={toDept}
                onChange={(e) => setToDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              >
                {['Quality', 'Production', 'Store'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Receiving User
            </label>
            <input
              type="text"
              value={toUser}
              onChange={(e) => setToUser(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Handoff Reason
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Instructions
            </label>
            <textarea
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full rounded-md border border-[#E3E8ED] p-3 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
