import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight, Boxes, Flame, Plus, Warehouse } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { MATERIAL_CONSUMPTION_LOGS } from '../mock/materials';
import { PageHeader } from '../components/ui/PageHeader';
import { KpiCard } from '../components/ui/KpiCard';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Modal } from '../components/ui/Modal';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';
import { MaterialRequest, RawMaterial } from '../types/lps';

export const MaterialsPage: React.FC = () => {
  const {
    rawMaterials,
    materialRequests,
    addMaterialRequest,
    updateMaterialRequestStatus,
    jobCards,
    currentUser,
  } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'raw';

  const [requestOpen, setRequestOpen] = useState(false);
  const [reqJobCard, setReqJobCard] = useState(jobCards[0].number);
  const [reqMaterial, setReqMaterial] = useState(rawMaterials[0].name);
  const [reqQty, setReqQty] = useState(250);

  const totalStock = rawMaterials.reduce((acc, m) => acc + m.currentStock, 0);
  const lowStockCount = rawMaterials.filter((m) => m.status !== 'Optimal').length;
  const pendingReqs = materialRequests.filter((r) => r.status === 'Pending').length;

  const handleSubmitRequest = () => {
    addMaterialRequest({
      id: `mr-${Date.now()}`,
      requestNumber: `MR-2026-${122 + materialRequests.length}`,
      jobCardNumber: reqJobCard,
      materialName: reqMaterial,
      quantity: reqQty,
      unit: 'KG',
      requestedBy: currentUser.name,
      requestedAt: 'Just now',
      status: 'Pending',
    });
    setRequestOpen(false);
  };

  const materialColumns: Column<RawMaterial>[] = [
    {
      key: 'code',
      header: 'Code',
      render: (m) => (
        <span className="font-mono text-xs font-semibold text-[#172B3A]">
          {m.code}
        </span>
      ),
    },
    {
      key: 'name',
      header: 'Raw Material',
      render: (m) => (
        <div>
          <p className="font-medium text-[#17212B]">{m.name}</p>
          <p className="text-[11px] text-[#667085]">{m.supplier}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (m) => <span className="text-xs">{m.category}</span>,
    },
    {
      key: 'stock',
      header: 'Current Stock',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-xs font-semibold">
          {m.currentStock.toLocaleString()} {m.unit}
        </span>
      ),
    },
    {
      key: 'minStock',
      header: 'Min Threshold',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-xs text-[#667085]">
          {m.minStock.toLocaleString()} {m.unit}
        </span>
      ),
    },
    {
      key: 'reserved',
      header: 'Reserved',
      align: 'right',
      render: (m) => (
        <span className="font-mono text-xs text-[#167C80]">
          {m.reservedStock.toLocaleString()} {m.unit}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (m) => <StatusBadge status={m.status} />,
    },
  ];

  const requestColumns: Column<MaterialRequest>[] = [
    {
      key: 'reqNum',
      header: 'Request #',
      render: (r) => (
        <span className="font-mono text-xs font-semibold text-[#172B3A]">
          {r.requestNumber}
        </span>
      ),
    },
    {
      key: 'jc',
      header: 'Job Card',
      render: (r) => (
        <span className="font-mono text-xs font-medium text-[#167C80]">
          {r.jobCardNumber}
        </span>
      ),
    },
    {
      key: 'material',
      header: 'Material',
      render: (r) => <span className="font-medium">{r.materialName}</span>,
    },
    {
      key: 'qty',
      header: 'Quantity',
      align: 'right',
      render: (r) => (
        <span className="font-mono text-xs">
          {r.quantity} {r.unit}
        </span>
      ),
    },
    {
      key: 'by',
      header: 'Requested By',
      render: (r) => (
        <span className="text-xs text-[#667085]">
          {r.requestedBy} · {r.requestedAt}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: (r) =>
        r.status === 'Pending' ? (
          <div className="flex justify-end gap-1.5">
            <button
              type="button"
              onClick={() => updateMaterialRequestStatus(r.id, 'Approved')}
              className="rounded border border-[#167C80] px-2 py-1 text-[11px] font-semibold text-[#167C80] hover:bg-[#167C80] hover:text-white"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => updateMaterialRequestStatus(r.id, 'Issued')}
              className="rounded bg-[#172B3A] px-2 py-1 text-[11px] font-semibold text-white"
            >
              Issue
            </button>
          </div>
        ) : (
          <span className="text-xs text-[#667085]">—</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Materials & Inventory"
        subtitle="Raw materials, warehouse stock levels, shop-floor requisitions, and consumption"
        breadcrumbs={[{ label: 'Materials' }]}
        actions={
          <button
            type="button"
            onClick={() => setRequestOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            New Material Request
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total Stock"
          value={`${totalStock.toLocaleString()} KG`}
          subtitle="Across 6 active SKUs"
          icon={Warehouse}
        />
        <KpiCard
          title="Low Stock"
          value={lowStockCount}
          trend="Copper & XLPE"
          trendTone="danger"
          icon={AlertTriangle}
        />
        <KpiCard
          title="Pending Requests"
          value={pendingReqs}
          trend="Awaiting store issue"
          trendTone="warning"
          icon={ArrowUpRight}
        />
        <KpiCard
          title="Material Consumption"
          value="1,201 KG"
          trend="Today's shift"
          trendTone="positive"
          icon={Flame}
        />
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'raw' ? {} : { tab })}
        tabs={[
          { key: 'raw', label: 'Raw Materials', count: rawMaterials.length },
          { key: 'stock', label: 'Stock Levels' },
          { key: 'requests', label: 'Material Requests', count: materialRequests.length },
          { key: 'consumption', label: 'Material Consumption', count: MATERIAL_CONSUMPTION_LOGS.length },
        ]}
      />

      {activeTab === 'raw' && (
        <DataTable
          columns={materialColumns}
          data={rawMaterials}
          keyExtractor={(m) => m.id}
        />
      )}

      {activeTab === 'stock' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rawMaterials.map((m) => {
            const pct = Math.min(100, Math.round((m.currentStock / (m.minStock * 2)) * 100));
            return (
              <div
                key={m.id}
                className="rounded-lg border border-[#E3E8ED] bg-white p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Boxes className="h-4 w-4 text-[#167C80]" />
                    <div>
                      <p className="text-sm font-semibold text-[#17212B]">{m.name}</p>
                      <p className="font-mono text-[11px] text-[#667085]">{m.code}</p>
                    </div>
                  </div>
                  <StatusBadge status={m.status} />
                </div>
                <ProgressBar
                  value={pct}
                  color={
                    m.status === 'Critical'
                      ? 'danger'
                      : m.status === 'Low Stock'
                        ? 'warning'
                        : 'teal'
                  }
                />
                <div className="flex justify-between text-xs text-[#667085]">
                  <span>
                    Available:{' '}
                    <strong className="font-mono text-[#17212B]">
                      {m.currentStock} {m.unit}
                    </strong>
                  </span>
                  <span>
                    Min:{' '}
                    <strong className="font-mono">
                      {m.minStock} {m.unit}
                    </strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'requests' && (
        <div className="space-y-5">
          <DataTable
            columns={requestColumns}
            data={materialRequests}
            keyExtractor={(r) => r.id}
          />
          <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
            <ContextualDiscussion
              relatedRecordId="MR-108"
              relatedRecordLink="/materials?tab=requests"
              title="Store & Production Material Request Discussion (MR-108)"
            />
          </div>
        </div>
      )}

      {activeTab === 'consumption' && (
        <DataTable
          columns={[
            {
              key: 'jc',
              header: 'Job Card',
              render: (c) => (
                <span className="font-mono text-xs font-semibold text-[#172B3A]">
                  {c.jobCardNumber}
                </span>
              ),
            },
            {
              key: 'mat',
              header: 'Material',
              render: (c) => <span className="font-medium">{c.materialName}</span>,
            },
            {
              key: 'issued',
              header: 'Issued',
              align: 'right',
              render: (c) => <span className="font-mono text-xs">{c.issued} {c.unit}</span>,
            },
            {
              key: 'consumed',
              header: 'Consumed',
              align: 'right',
              render: (c) => (
                <span className="font-mono text-xs font-semibold text-[#167C80]">
                  {c.consumed} {c.unit}
                </span>
              ),
            },
            {
              key: 'scrap',
              header: 'Scrap',
              align: 'right',
              render: (c) => (
                <span className="font-mono text-xs text-[#DC2626]">
                  {c.scrap} {c.unit}
                </span>
              ),
            },
            {
              key: 'op',
              header: 'Operator',
              render: (c) => <span className="text-xs text-[#667085]">{c.operator} · {c.recordedAt}</span>,
            },
          ]}
          data={MATERIAL_CONSUMPTION_LOGS}
          keyExtractor={(c) => c.id}
        />
      )}

      <Modal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="New Material Request"
        footer={
          <>
            <button
              type="button"
              onClick={() => setRequestOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmitRequest}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Submit Request
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Job Card
            </label>
            <select
              value={reqJobCard}
              onChange={(e) => setReqJobCard(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            >
              {jobCards.map((jc) => (
                <option key={jc.id} value={jc.number}>
                  {jc.number} — {jc.productName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Raw Material
            </label>
            <select
              value={reqMaterial}
              onChange={(e) => setReqMaterial(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            >
              {rawMaterials.map((rm) => (
                <option key={rm.id} value={rm.name}>
                  {rm.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Quantity (KG)
            </label>
            <input
              type="number"
              value={reqQty}
              onChange={(e) => setReqQty(Number(e.target.value))}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
