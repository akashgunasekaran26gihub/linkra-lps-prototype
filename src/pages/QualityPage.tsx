import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck, RotateCcw, XOctagon } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { KpiCard } from '../components/ui/KpiCard';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { QCInspection } from '../types/lps';

export const QualityPage: React.FC = () => {
  const { inspections } = useAppState();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'pending';

  const pendingCount = inspections.filter((i) => i.status === 'Pending').length;
  const passedCount = inspections.filter((i) => i.status === 'Passed').length;
  const failedCount = inspections.filter((i) => i.status === 'Failed').length;
  const reworkCount = inspections.filter((i) => i.status === 'Rework').length;

  const filtered = inspections.filter((i) => {
    if (activeTab === 'pending') return i.status === 'Pending';
    if (activeTab === 'rework') return i.status === 'Rework';
    if (activeTab === 'rejected') return i.status === 'Failed';
    return true;
  });

  const columns: Column<QCInspection>[] = [
    {
      key: 'jc',
      header: 'Job Card',
      render: (i) => (
        <div>
          <span className="font-mono text-xs font-bold text-[#172B3A]">
            {i.jobCardNumber}
          </span>
          <p className="font-mono text-[11px] text-[#667085]">{i.inspectionNumber}</p>
        </div>
      ),
    },
    {
      key: 'product',
      header: 'Product',
      render: (i) => <span className="font-medium text-[#17212B]">{i.productName}</span>,
    },
    {
      key: 'qty',
      header: 'Quantity',
      align: 'right',
      render: (i) => (
        <span className="font-mono text-xs">
          {i.quantity.toLocaleString()} {i.unit}
        </span>
      ),
    },
    {
      key: 'type',
      header: 'Inspection Type',
      render: (i) => <span className="text-xs">{i.inspectionType}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (i) => <StatusBadge status={i.status} />,
    },
    {
      key: 'qc',
      header: 'Assigned QC',
      render: (i) => <span className="text-xs text-[#17212B]">{i.assignedQC}</span>,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (i) => (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/quality/inspection/${i.id}`);
          }}
          className="rounded-md border border-[#E3E8ED] bg-white px-3 py-1 text-xs font-semibold text-[#172B3A] hover:border-[#167C80] hover:text-[#167C80]"
        >
          Inspect
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Quality Control"
        subtitle="Manage in-process and final release inspections, rework queues, and rejection tracking"
        breadcrumbs={[{ label: 'Quality' }, { label: 'QC Dashboard' }]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="QC Pending"
          value={pendingCount}
          trend="Requires sign-off"
          trendTone="warning"
          icon={ClipboardCheck}
        />
        <KpiCard
          title="Passed Today"
          value={passedCount}
          trend="97.1% pass rate"
          trendTone="positive"
          icon={CheckCircle2}
        />
        <KpiCard
          title="Failed Today"
          value={failedCount}
          trend="Quarantined"
          trendTone="danger"
          icon={XOctagon}
        />
        <KpiCard
          title="Rework"
          value={reworkCount}
          trend="Active recovery"
          trendTone="warning"
          icon={RotateCcw}
        />
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'pending' ? {} : { tab })}
        tabs={[
          { key: 'pending', label: 'Pending Inspections', count: pendingCount },
          { key: 'inspections', label: 'All Inspections', count: inspections.length },
          { key: 'rework', label: 'Rework', count: reworkCount },
          { key: 'rejected', label: 'Rejected Output', count: failedCount },
        ]}
      />

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(i) => i.id}
        onRowClick={(i) => navigate(`/quality/inspection/${i.id}`)}
      />
    </div>
  );
};
