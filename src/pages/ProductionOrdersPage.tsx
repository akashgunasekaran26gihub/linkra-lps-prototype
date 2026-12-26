import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CUSTOMERS } from '../mock/customers';
import { PageHeader } from '../components/ui/PageHeader';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { Drawer, Modal } from '../components/ui/Modal';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';
import { ProductionOrder } from '../types/lps';

export const ProductionOrdersPage: React.FC = () => {
  const { productionOrders, jobCards, products, addProductionOrder } = useAppState();
  const navigate = useNavigate();

  const [selectedOrder, setSelectedOrder] = useState<ProductionOrder | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [customer, setCustomer] = useState(CUSTOMERS[0].name);
  const [productId, setProductId] = useState(products[0].id);
  const [quantity, setQuantity] = useState(1500);
  const [dueDate, setDueDate] = useState('Dec 30, 2026');

  const handleCreateOrder = () => {
    const product = products.find((p) => p.id === productId) || products[0];
    const nextNum = 47 + productionOrders.length;
    addProductionOrder({
      id: `po-${Date.now()}`,
      orderNumber: `PO-2026-0${nextNum}`,
      customer,
      productId: product.id,
      productName: product.name,
      quantity,
      unit: product.unit,
      jobCardIds: [],
      status: 'Planned',
      dueDate,
      priority: 'Medium',
    });
    setCreateOpen(false);
  };

  const columns: Column<ProductionOrder>[] = [
    {
      key: 'orderNumber',
      header: 'Order Number',
      render: (po) => (
        <span className="font-mono text-xs font-semibold text-[#172B3A]">
          {po.orderNumber}
        </span>
      ),
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (po) => <span className="font-medium text-[#17212B]">{po.customer}</span>,
    },
    {
      key: 'product',
      header: 'Product',
      render: (po) => <span className="text-sm">{po.productName}</span>,
    },
    {
      key: 'quantity',
      header: 'Quantity',
      align: 'right',
      render: (po) => (
        <span className="font-mono text-xs font-medium">
          {po.quantity.toLocaleString()} {po.unit}
        </span>
      ),
    },
    {
      key: 'jobCards',
      header: 'Job Cards',
      render: (po) => (
        <span className="rounded-md bg-[#F6F8FA] px-2 py-0.5 font-mono text-xs font-semibold text-[#167C80] border border-[#E3E8ED]">
          {po.jobCardIds.length} Job Card{po.jobCardIds.length === 1 ? '' : 's'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Production Status',
      render: (po) => <StatusBadge status={po.status} />,
    },
    {
      key: 'priority',
      header: 'Priority',
      render: (po) => <PriorityBadge priority={po.priority} />,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      render: (po) => <span className="text-xs text-[#667085]">{po.dueDate}</span>,
    },
  ];

  const associatedJobs = selectedOrder
    ? jobCards.filter(
        (jc) =>
          selectedOrder.jobCardIds.includes(jc.id) ||
          jc.productionOrder === selectedOrder.orderNumber
      )
    : [];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Production Orders"
        subtitle="Customer manufacturing orders linked to shop-floor Job Cards"
        breadcrumbs={[
          { label: 'Production', to: '/production/overview' },
          { label: 'Production Orders' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Create Production Order
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={productionOrders}
        keyExtractor={(po) => po.id}
        onRowClick={(po) => setSelectedOrder(po)}
      />

      <Drawer
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `${selectedOrder.orderNumber} — Associated Job Cards` : ''}
        subtitle={
          selectedOrder
            ? `${selectedOrder.customer} · ${selectedOrder.productName} (${selectedOrder.quantity} ${selectedOrder.unit})`
            : ''
        }
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3">
              <span className="text-xs font-medium text-[#667085]">Order Status</span>
              <StatusBadge status={selectedOrder.status} />
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                Linked Job Cards ({associatedJobs.length})
              </h4>
              {associatedJobs.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#E3E8ED] p-5 text-center">
                  <p className="text-xs text-[#667085]">
                    No Job Cards created for this order yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOrder(null);
                      navigate('/production/job-cards/create');
                    }}
                    className="mt-3 rounded-lg bg-[#172B3A] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    + Create Job Card
                  </button>
                </div>
              ) : (
                associatedJobs.map((jc) => (
                  <div
                    key={jc.id}
                    onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                    className="cursor-pointer rounded-lg border border-[#E3E8ED] p-3.5 hover:border-[#167C80] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#172B3A]">
                        {jc.number}
                      </span>
                      <StatusBadge status={jc.status} />
                    </div>
                    <p className="mt-1 text-xs text-[#667085]">
                      {jc.workCenter} · {jc.machine} · Operator: {jc.operator}
                    </p>
                    <div className="mt-2">
                      <ProgressBar value={jc.progress} showLabel height="sm" />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#E3E8ED] pt-4">
              <ContextualDiscussion
                relatedRecordId={selectedOrder.orderNumber}
                relatedRecordLink="/production/orders"
                title={`Order Discussion (${selectedOrder.orderNumber})`}
              />
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create Production Order"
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
              onClick={handleCreateOrder}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Create Order
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Customer
            </label>
            <select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            >
              {CUSTOMERS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Product
            </label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Quantity (KG)
              </label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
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
        </div>
      </Modal>
    </div>
  );
};
