import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { Drawer, Modal } from '../components/ui/Modal';
import {
  DepartmentName,
  DepartmentRequest,
  DepartmentRequestType,
} from '../types/collaboration';
import { PriorityLevel } from '../types/lps';

export const DepartmentRequestsPage: React.FC = () => {
  const {
    departmentRequests,
    createDepartmentRequest,
    updateDepartmentRequestStatus,
    currentUser,
  } = useAppState();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedReq, setSelectedReq] = useState<DepartmentRequest | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [reqType, setReqType] = useState<DepartmentRequestType>('Material Request');
  const [fromDept, setFromDept] = useState<DepartmentName>('Production');
  const [toDept, setToDept] = useState<DepartmentName>('Store');
  const [relatedRecord, setRelatedRecord] = useState('JC-1026');
  const [priority, setPriority] = useState<PriorityLevel>('High');
  const [assignedTo, setAssignedTo] = useState('Suresh Babu');
  const [dueDate, setDueDate] = useState('Today, 3:00 PM');
  const [description, setDescription] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return departmentRequests.filter((r) => {
      if (
        deptFilter !== 'All' &&
        r.fromDepartment !== deptFilter &&
        r.toDepartment !== deptFilter
      ) {
        return false;
      }
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      if (
        q &&
        !r.requestNumber.toLowerCase().includes(q) &&
        !r.relatedRecord.toLowerCase().includes(q) &&
        !r.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [departmentRequests, search, deptFilter, statusFilter]);

  const handleCreate = () => {
    if (!description.trim()) return;
    createDepartmentRequest({
      requestType: reqType,
      requestedBy: currentUser.name,
      fromDepartment: fromDept,
      toDepartment: toDept,
      relatedRecord,
      priority,
      description,
      attachments: [],
      dueDate,
      status: 'Submitted',
      assignedTo,
    });
    setCreateOpen(false);
    setDescription('');
  };

  const columns: Column<DepartmentRequest>[] = [
    {
      key: 'num',
      header: 'Request ID',
      render: (r) => (
        <span className="font-mono text-xs font-bold text-[#172B3A]">
          {r.requestNumber}
        </span>
      ),
    },
    {
      key: 'type',
      header: 'Request Type',
      render: (r) => <span className="text-xs font-semibold">{r.requestType}</span>,
    },
    {
      key: 'flow',
      header: 'Department Flow',
      render: (r) => (
        <div className="inline-flex items-center gap-1.5 text-xs">
          <span className="font-medium text-[#172B3A]">{r.fromDepartment}</span>
          <ArrowRight className="h-3 w-3 text-[#167C80]" />
          <span className="font-semibold text-[#167C80]">{r.toDepartment}</span>
        </div>
      ),
    },
    {
      key: 'record',
      header: 'Related Record',
      render: (r) => (
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          {r.relatedRecord}
        </span>
      ),
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (r) => <PriorityBadge priority={r.priority} />,
    },
    {
      key: 'assigned',
      header: 'Assigned To',
      render: (r) => <span className="text-xs">{r.assignedTo}</span>,
    },
    {
      key: 'due',
      header: 'Due Date',
      render: (r) => <span className="text-xs text-[#667085]">{r.dueDate}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Department Requests"
        subtitle="Structured cross-department workflows for Materials, QC, Rework, and Maintenance"
        breadcrumbs={[
          { label: 'Collaboration & Workflow', to: '/communication' },
          { label: 'Department Requests' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            New Request
          </button>
        }
      />

      {/* Department-to-Department Workflow Reference */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {[
          {
            title: 'Production → Store',
            steps: ['Material Request', 'Store Review', 'Approved', 'Issued', 'Notified'],
          },
          {
            title: 'Production → Quality',
            steps: ['Completed', 'QC Request', 'Inspection', 'Pass / Rework'],
          },
          {
            title: 'Production → Maintenance',
            steps: ['Machine Issue', 'Maint Request', 'Repair', 'Restored'],
          },
        ].map((wf) => (
          <div
            key={wf.title}
            className="rounded-lg border border-[#E3E8ED] bg-white p-3.5"
          >
            <p className="text-xs font-semibold text-[#172B3A] mb-2">{wf.title}</p>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#667085]">
              {wf.steps.map((s, idx) => (
                <React.Fragment key={s}>
                  {idx > 0 && <ArrowRight className="h-3 w-3 text-[#167C80]" />}
                  <span className="rounded bg-[#F6F8FA] px-2 py-0.5 border border-[#E3E8ED]">
                    {s}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search Request ID, JC-1026, description...',
        }}
        filters={[
          {
            key: 'dept',
            label: 'Department',
            value: deptFilter,
            onChange: setDeptFilter,
            options: ['Production', 'Quality', 'Store', 'Maintenance'].map((d) => ({
              label: d,
              value: d,
            })),
          },
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              'Submitted',
              'Acknowledged',
              'In Progress',
              'Completed',
              'Rejected',
            ].map((s) => ({ label: s, value: s })),
          },
        ]}
        onReset={() => {
          setSearch('');
          setDeptFilter('All');
          setStatusFilter('All');
        }}
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(r) => r.id}
        onRowClick={(r) => setSelectedReq(r)}
      />

      <Drawer
        open={Boolean(selectedReq)}
        onClose={() => setSelectedReq(null)}
        title={selectedReq ? `${selectedReq.requestNumber} · ${selectedReq.requestType}` : ''}
        subtitle={
          selectedReq
            ? `${selectedReq.fromDepartment} → ${selectedReq.toDepartment} · Related: ${selectedReq.relatedRecord}`
            : ''
        }
      >
        {selectedReq && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3">
              <span className="text-xs text-[#667085]">Current Status</span>
              <StatusBadge status={selectedReq.status} />
            </div>

            <div className="space-y-2 text-xs">
              <p>
                <strong className="text-[#667085]">Requested By:</strong>{' '}
                {selectedReq.requestedBy} ({selectedReq.createdAt})
              </p>
              <p>
                <strong className="text-[#667085]">Assigned To:</strong>{' '}
                {selectedReq.assignedTo}
              </p>
              <p>
                <strong className="text-[#667085]">Due:</strong> {selectedReq.dueDate}
              </p>
            </div>

            <div className="rounded-lg border border-[#E3E8ED] p-3.5">
              <p className="text-xs font-semibold text-[#667085] mb-1">
                Description
              </p>
              <p className="text-sm text-[#17212B]">{selectedReq.description}</p>
            </div>

            {selectedReq.relatedLink && (
              <button
                type="button"
                onClick={() => navigate(selectedReq.relatedLink!)}
                className="w-full rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] py-2 text-xs font-semibold text-[#172B3A] hover:border-[#167C80]"
              >
                Open Related Record ({selectedReq.relatedRecord})
              </button>
            )}

            <div className="border-t border-[#E3E8ED] pt-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                Workflow Actions
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateDepartmentRequestStatus(selectedReq.id, 'Acknowledged');
                    setSelectedReq(null);
                  }}
                  className="rounded-lg border border-[#E3E8ED] py-2 text-xs font-semibold hover:bg-[#F6F8FA]"
                >
                  Acknowledge
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateDepartmentRequestStatus(selectedReq.id, 'In Progress');
                    setSelectedReq(null);
                  }}
                  className="rounded-lg border border-[#167C80] text-[#167C80] py-2 text-xs font-semibold hover:bg-[#167C80]/10"
                >
                  Start / Approve
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateDepartmentRequestStatus(selectedReq.id, 'Completed');
                    setSelectedReq(null);
                  }}
                  className="rounded-lg bg-[#16A34A] py-2 text-xs font-semibold text-white"
                >
                  Complete
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateDepartmentRequestStatus(selectedReq.id, 'Rejected');
                    setSelectedReq(null);
                  }}
                  className="rounded-lg bg-[#DC2626] py-2 text-xs font-semibold text-white"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New Department Request"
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
              Submit Request
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Request Type
              </label>
              <select
                value={reqType}
                onChange={(e) => setReqType(e.target.value as DepartmentRequestType)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
              >
                {[
                  'Material Request',
                  'QC Request',
                  'Rework Request',
                  'Maintenance Request',
                  'Production Support',
                  'Document Request',
                  'Approval Request',
                ].map((t) => (
                  <option key={t} value={t}>
                    {t}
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
                value={relatedRecord}
                onChange={(e) => setRelatedRecord(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                From Department
              </label>
              <select
                value={fromDept}
                onChange={(e) => setFromDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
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
                To Department
              </label>
              <select
                value={toDept}
                onChange={(e) => setToDept(e.target.value as DepartmentName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
              >
                {['Store', 'Quality', 'Production', 'Maintenance'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Due Date
              </label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Assigned To
            </label>
            <input
              type="text"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Specify quantity, defect details, or action required..."
              className="w-full rounded-md border border-[#E3E8ED] p-3 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
