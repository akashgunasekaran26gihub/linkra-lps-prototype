import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CalendarRange,
  Download,
  Kanban,
  List,
  Plus,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { JobCard, JobCardStatus, WorkCenterName } from '../types/lps';

type ViewMode = 'list' | 'kanban' | 'gantt';

const KANBAN_COLUMNS: { key: string; label: string; statuses: JobCardStatus[] }[] = [
  { key: 'DRAFT', label: 'DRAFT', statuses: ['Draft'] },
  { key: 'APPROVED', label: 'APPROVED', statuses: ['Approved'] },
  { key: 'SCHEDULED', label: 'SCHEDULED', statuses: ['Scheduled', 'Assigned'] },
  { key: 'IN PROGRESS', label: 'IN PROGRESS', statuses: ['In Progress', 'Delayed', 'Paused'] },
  { key: 'QC PENDING', label: 'QC PENDING', statuses: ['QC Pending'] },
  { key: 'REWORK', label: 'REWORK', statuses: ['Rework'] },
  { key: 'COMPLETED', label: 'COMPLETED', statuses: ['Completed', 'Closed'] },
];

const GANTT_WORK_CENTERS: WorkCenterName[] = [
  'Extrusion',
  'Drawing',
  'Cutting',
  'Testing',
  'Packaging',
];
const HOURS = [8, 10, 12, 14, 16, 18];

export const JobCardsListPage: React.FC = () => {
  const { jobCards, currentRole, showToast } = useAppState();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(
    searchParams.get('status') || 'All'
  );
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [wcFilter, setWcFilter] = useState('All');
  const [operatorFilter, setOperatorFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [customerFilter, setCustomerFilter] = useState('All');
  const [productFilter, setProductFilter] = useState('All');

  const operators = Array.from(new Set(jobCards.map((j) => j.operator)));
  const customers = Array.from(new Set(jobCards.map((j) => j.customer)));
  const products = Array.from(new Set(jobCards.map((j) => j.productName)));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobCards.filter((jc) => {
      if (
        q &&
        !jc.number.toLowerCase().includes(q) &&
        !jc.productName.toLowerCase().includes(q) &&
        !jc.customer.toLowerCase().includes(q) &&
        !jc.operator.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (statusFilter !== 'All' && jc.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && jc.priority !== priorityFilter) return false;
      if (wcFilter !== 'All' && jc.workCenter !== wcFilter) return false;
      if (operatorFilter !== 'All' && jc.operator !== operatorFilter) return false;
      if (customerFilter !== 'All' && jc.customer !== customerFilter) return false;
      if (productFilter !== 'All' && jc.productName !== productFilter) return false;
      if (
        dateFilter === 'Today' &&
        !jc.targetDate.toLowerCase().includes('today')
      ) {
        return false;
      }
      return true;
    });
  }, [
    jobCards,
    search,
    statusFilter,
    priorityFilter,
    wcFilter,
    operatorFilter,
    dateFilter,
    customerFilter,
    productFilter,
  ]);

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setWcFilter('All');
    setOperatorFilter('All');
    setDateFilter('All');
    setCustomerFilter('All');
    setProductFilter('All');
  };

  const canCreate =
    currentRole === 'Super Admin' ||
    currentRole === 'Production Manager' ||
    currentRole === 'Supervisor';

  const columns: Column<JobCard>[] = [
    {
      key: 'number',
      header: 'Job Card',
      render: (jc) => (
        <span className="font-mono text-xs font-semibold text-[#172B3A]">
          {jc.number}
        </span>
      ),
    },
    {
      key: 'product',
      header: 'Product',
      render: (jc) => (
        <div>
          <p className="font-medium text-[#17212B]">{jc.productName}</p>
          <p className="text-[11px] text-[#667085]">{jc.customer}</p>
        </div>
      ),
    },
    {
      key: 'workCenter',
      header: 'Work Center',
      render: (jc) => (
        <span className="text-xs text-[#17212B]">
          {jc.workCenter} · <span className="font-mono text-[#667085]">{jc.machine}</span>
        </span>
      ),
    },
    {
      key: 'planned',
      header: 'Planned',
      align: 'right',
      render: (jc) => (
        <span className="font-mono text-xs">
          {jc.plannedQty.toLocaleString()} {jc.unit}
        </span>
      ),
    },
    {
      key: 'progress',
      header: 'Progress',
      width: '140px',
      render: (jc) => (
        <ProgressBar
          value={jc.progress}
          showLabel
          height="sm"
          color={jc.status === 'Delayed' ? 'danger' : 'teal'}
        />
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (jc) => <StatusBadge status={jc.status} />,
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (jc) => <PriorityBadge priority={jc.priority} />,
    },
    {
      key: 'operator',
      header: 'Operator',
      render: (jc) => <span className="text-xs">{jc.operator}</span>,
    },
    {
      key: 'due',
      header: 'Target Date',
      render: (jc) => <span className="text-xs text-[#667085]">{jc.targetDate}</span>,
    },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title={currentRole === 'Operator' ? 'My Job Cards' : 'Job Cards'}
        subtitle="Manage and monitor production work across shop-floor work centers"
        breadcrumbs={[
          { label: 'Production', to: '/production/overview' },
          { label: 'Job Cards' },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => showToast(`Exported ${filtered.length} Job Cards to CSV`)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3.5 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <Download className="h-3.5 w-3.5 text-[#667085]" />
              Export
            </button>
            {canCreate && (
              <button
                type="button"
                onClick={() => navigate('/production/job-cards/create')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A] shadow-sm"
              >
                <Plus className="h-4 w-4" />
                Create Job Card
              </button>
            )}
          </>
        }
      />

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search Job Card, Product, Customer, Operator...',
        }}
        filters={[
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              'Draft',
              'Approved',
              'Scheduled',
              'In Progress',
              'QC Pending',
              'Rework',
              'Delayed',
              'Completed',
            ].map((s) => ({ label: s, value: s })),
          },
          {
            key: 'priority',
            label: 'Priority',
            value: priorityFilter,
            onChange: setPriorityFilter,
            options: ['Critical', 'High', 'Medium', 'Low'].map((p) => ({
              label: p,
              value: p,
            })),
          },
          {
            key: 'wc',
            label: 'Work Center',
            value: wcFilter,
            onChange: setWcFilter,
            options: GANTT_WORK_CENTERS.map((w) => ({ label: w, value: w })),
          },
          {
            key: 'operator',
            label: 'Operator',
            value: operatorFilter,
            onChange: setOperatorFilter,
            options: operators.map((o) => ({ label: o, value: o })),
          },
          {
            key: 'date',
            label: 'Date',
            value: dateFilter,
            onChange: setDateFilter,
            options: [
              { label: 'Today', value: 'Today' },
              { label: 'Upcoming / Past', value: 'Other' },
            ],
          },
          {
            key: 'customer',
            label: 'Customer',
            value: customerFilter,
            onChange: setCustomerFilter,
            options: customers.map((c) => ({ label: c, value: c })),
          },
          {
            key: 'product',
            label: 'Product',
            value: productFilter,
            onChange: setProductFilter,
            options: products.map((p) => ({ label: p, value: p })),
          },
        ]}
        onReset={resetFilters}
        rightSlot={
          <div className="inline-flex rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-0.5">
            {(
              [
                { key: 'list', label: 'List', icon: List },
                { key: 'kanban', label: 'Kanban', icon: Kanban },
                { key: 'gantt', label: 'Gantt', icon: CalendarRange },
              ] as const
            ).map((v) => {
              const Icon = v.icon;
              const active = viewMode === v.key;
              return (
                <button
                  key={v.key}
                  type="button"
                  onClick={() => setViewMode(v.key)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#172B3A] shadow-xs'
                      : 'text-[#667085] hover:text-[#17212B]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {v.label}
                </button>
              );
            })}
          </div>
        }
      />

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <DataTable
          columns={columns}
          data={filtered}
          keyExtractor={(jc) => jc.id}
          onRowClick={(jc) => navigate(`/production/job-cards/${jc.id}`)}
        />
      )}

      {/* KANBAN VIEW */}
      {viewMode === 'kanban' && (
        <div className="flex gap-3.5 overflow-x-auto pb-3">
          {KANBAN_COLUMNS.map((col) => {
            const colCards = filtered.filter((jc) =>
              col.statuses.includes(jc.status)
            );
            return (
              <div
                key={col.key}
                className="w-68 shrink-0 rounded-xl border border-[#E3E8ED] bg-[#F6F8FA] flex flex-col"
              >
                <div className="flex items-center justify-between border-b border-[#E3E8ED] px-3.5 py-2.5 bg-white rounded-t-xl">
                  <span className="text-[11px] font-bold tracking-wider text-[#172B3A] uppercase">
                    {col.label}
                  </span>
                  <span className="rounded-full bg-[#F6F8FA] px-2 py-0.5 text-[11px] font-semibold text-[#667085] border border-[#E3E8ED]">
                    {colCards.length}
                  </span>
                </div>
                <div className="space-y-2.5 p-2.5 flex-1">
                  {colCards.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-[#E3E8ED] p-4 text-center text-xs text-[#667085]">
                      No jobs
                    </div>
                  ) : (
                    colCards.map((jc) => (
                      <div
                        key={jc.id}
                        onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                        className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-3 shadow-2xs hover:border-[#167C80]/50 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#172B3A]">
                            {jc.number}
                          </span>
                          <PriorityBadge priority={jc.priority} />
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-[#17212B]">
                          {jc.productName}
                        </p>
                        <p className="text-xs text-[#667085] truncate">
                          {jc.customer}
                        </p>
                        <div className="mt-2.5">
                          <ProgressBar
                            value={jc.progress}
                            showLabel
                            height="sm"
                            color={
                              jc.status === 'Delayed'
                                ? 'danger'
                                : jc.status === 'Completed'
                                ? 'success'
                                : 'teal'
                            }
                          />
                        </div>
                        <div className="mt-2.5 flex items-center justify-between border-t border-[#E3E8ED] pt-2 text-[11px] text-[#667085]">
                          <span>Op: {jc.operator}</span>
                          <span>{jc.targetDate}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* GANTT VIEW */}
      {viewMode === 'gantt' && (
        <div className="overflow-x-auto rounded-lg border border-[#E3E8ED] bg-white">
          <div className="min-w-[780px]">
            <div className="grid grid-cols-7 border-b border-[#E3E8ED] bg-[#F6F8FA] text-xs font-semibold text-[#667085]">
              <div className="px-4 py-3 border-r border-[#E3E8ED]">Work Center</div>
              {HOURS.map((h) => (
                <div key={h} className="px-3 py-3 text-center border-r border-[#E3E8ED] last:border-r-0">
                  {h > 12 ? `${h - 12} PM` : h === 12 ? '12 PM' : `${h} AM`}
                </div>
              ))}
            </div>
            {GANTT_WORK_CENTERS.map((wc) => {
              const rowJobs = filtered.filter((j) => j.workCenter === wc);
              return (
                <div
                  key={wc}
                  className="grid grid-cols-7 border-b border-[#E3E8ED] last:border-b-0 min-h-[64px]"
                >
                  <div className="flex items-center px-4 py-3 text-xs font-semibold text-[#172B3A] border-r border-[#E3E8ED] bg-[#F6F8FA]/40">
                    {wc}
                  </div>
                  <div className="col-span-6 relative flex items-center px-2 py-2">
                    {rowJobs.map((jc) => {
                      const leftPct = Math.max(0, ((jc.startTimeHour - 8) / 10) * 100);
                      const widthPct = Math.min(100 - leftPct, (jc.durationHours / 10) * 100);
                      return (
                        <button
                          key={jc.id}
                          type="button"
                          onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          className={`absolute flex items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-medium text-white shadow-xs transition-opacity hover:opacity-90 ${
                            jc.status === 'Delayed'
                              ? 'bg-[#DC2626]'
                              : jc.status === 'QC Pending'
                              ? 'bg-[#D97706]'
                              : jc.status === 'Completed'
                              ? 'bg-[#16A34A]'
                              : 'bg-[#167C80]'
                          }`}
                        >
                          <span className="truncate font-mono font-semibold">
                            {jc.number} · {jc.productName}
                          </span>
                          <span className="ml-2 shrink-0 text-[10px] opacity-90">
                            {jc.progress}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
