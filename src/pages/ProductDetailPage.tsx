import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Tabs } from '../components/ui/Tabs';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, jobCards, inspections, rawMaterials } = useAppState();
  const [activeTab, setActiveTab] = useState('overview');

  const product = products.find((p) => p.id === id) || products[0];

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        action={
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="rounded-lg bg-[#172B3A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Products
          </button>
        }
      />
    );
  }

  const productJobs = jobCards.filter((jc) => jc.productId === product.id);
  const productInspections = inspections.filter(
    (i) => i.productName === product.name
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={product.name}
        subtitle={`${product.code} · ${product.category}`}
        breadcrumbs={[
          { label: 'Products', to: '/products' },
          { label: product.name },
        ]}
        badge={<StatusBadge status={product.productionStatus} size="md" />}
        actions={
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Product Code</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#172B3A]">
            {product.code}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Category</p>
          <p className="mt-1 text-sm font-semibold text-[#17212B]">
            {product.category}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Specification</p>
          <p className="mt-1 text-sm font-semibold text-[#17212B]">
            {product.specification}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Customer</p>
          <p className="mt-1 text-sm font-semibold text-[#17212B]">
            {product.customer}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Standard Quantity</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#17212B]">
            {product.standardQty.toLocaleString()} {product.unit}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Active Job Cards</p>
          <p className="mt-1 font-mono text-sm font-semibold text-[#167C80]">
            {productJobs.length}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-[#E3E8ED] bg-white">
        <div className="px-5 pt-2">
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { key: 'overview', label: 'Overview' },
              { key: 'history', label: 'Production History' },
              { key: 'job-cards', label: 'Job Cards', count: productJobs.length },
              { key: 'quality', label: 'Quality', count: productInspections.length },
              { key: 'materials', label: 'Materials' },
              { key: 'discussion', label: 'Discussion' },
            ]}
          />
        </div>

        <div className="p-5">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3.5">
                <p className="text-xs text-[#667085]">Conductor Size</p>
                <p className="mt-1 text-sm font-semibold">{product.conductorSize}</p>
              </div>
              <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3.5">
                <p className="text-xs text-[#667085]">Insulation Type</p>
                <p className="mt-1 text-sm font-semibold">{product.insulationType}</p>
              </div>
              <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3.5">
                <p className="text-xs text-[#667085]">Voltage Rating</p>
                <p className="mt-1 text-sm font-semibold">{product.voltageRating}</p>
              </div>
              <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-3.5">
                <p className="text-xs text-[#667085]">Standard Outer Diameter</p>
                <p className="mt-1 font-mono text-sm font-semibold">
                  {product.standardDiameter}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-2.5 text-sm">
              {[
                { batch: 'B-2026-112', date: 'Yesterday', qty: '1,000 KG', yield: '97.5%' },
                { batch: 'B-2026-104', date: 'Dec 22, 2026', qty: '850 KG', yield: '96.8%' },
                { batch: 'B-2026-098', date: 'Dec 18, 2026', qty: '1,200 KG', yield: '98.1%' },
              ].map((h) => (
                <div
                  key={h.batch}
                  className="flex items-center justify-between rounded-lg border border-[#E3E8ED] p-3.5"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#172B3A]">
                      {h.batch}
                    </span>
                    <span className="ml-3 text-xs text-[#667085]">{h.date}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="font-mono font-medium">{h.qty}</span>
                    <span className="font-semibold text-[#16A34A]">
                      Yield: {h.yield}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'job-cards' && (
            <div className="space-y-2.5">
              {productJobs.map((jc) => (
                <div
                  key={jc.id}
                  onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                  className="cursor-pointer flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] p-3.5 hover:border-[#167C80]"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-[#172B3A]">
                      {jc.number}
                    </span>
                    <p className="text-xs text-[#667085]">
                      {jc.operation} · Operator: {jc.operator}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 w-48">
                    <ProgressBar value={jc.progress} showLabel height="sm" />
                    <StatusBadge status={jc.status} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="space-y-2.5">
              {productInspections.length === 0 ? (
                <EmptyState title="No recent QC records" />
              ) : (
                productInspections.map((insp) => (
                  <div
                    key={insp.id}
                    onClick={() => navigate(`/quality/inspection/${insp.id}`)}
                    className="cursor-pointer flex items-center justify-between rounded-lg border border-[#E3E8ED] p-3.5 hover:border-[#167C80]"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-[#172B3A]">
                        {insp.inspectionNumber}
                      </span>
                      <p className="text-xs text-[#667085]">
                        {insp.jobCardNumber} · {insp.inspectionType}
                      </p>
                    </div>
                    <StatusBadge status={insp.status} />
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-2.5">
              {rawMaterials.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-lg border border-[#E3E8ED] p-3.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#17212B]">{m.name}</p>
                    <p className="font-mono text-xs text-[#667085]">{m.code}</p>
                  </div>
                  <StatusBadge status={m.status} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'discussion' && (
            <ContextualDiscussion
              relatedRecordId={product.code}
              relatedRecordLink={`/products/${product.id}`}
              title={`${product.name} (${product.code}) — Engineering & Production Discussion`}
            />
          )}
        </div>
      </div>
    </div>
  );
};
