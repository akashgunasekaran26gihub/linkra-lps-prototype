import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ClipboardList,
  Package,
  FileSpreadsheet,
  ShieldCheck,
  MessageSquare,
  CheckSquare,
  ArrowRightLeft,
  FileText,
  X,
} from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const GlobalSearchModal: React.FC = () => {
  const {
    globalSearchOpen,
    setGlobalSearchOpen,
    jobCards,
    products,
    productionOrders,
    inspections,
    messages,
    tasks,
    handoffs,
    sharedFiles,
  } = useAppState();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen(!globalSearchOpen);
      }
      if (e.key === 'Escape' && globalSearchOpen) {
        setGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [globalSearchOpen, setGlobalSearchOpen]);

  if (!globalSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedJobs = jobCards
    .filter(
      (jc) =>
        !q ||
        jc.number.toLowerCase().includes(q) ||
        jc.productName.toLowerCase().includes(q) ||
        jc.customer.toLowerCase().includes(q) ||
        jc.machine.toLowerCase().includes(q) ||
        jc.operator.toLowerCase().includes(q)
    )
    .slice(0, 4);

  const matchedProducts = products
    .filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.customer.toLowerCase().includes(q)
    )
    .slice(0, 3);

  const matchedOrders = productionOrders
    .filter(
      (o) =>
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q)
    )
    .slice(0, 2);

  const matchedInspections = inspections
    .filter(
      (i) =>
        !q ||
        i.inspectionNumber.toLowerCase().includes(q) ||
        i.jobCardNumber.toLowerCase().includes(q)
    )
    .slice(0, 2);

  const matchedTasks = tasks
    .filter(
      (t) =>
        q &&
        (t.title.toLowerCase().includes(q) ||
          (t.relatedRecord || '').toLowerCase().includes(q))
    )
    .slice(0, 2);

  const matchedHandoffs = handoffs
    .filter(
      (h) =>
        q &&
        (h.handoffNumber.toLowerCase().includes(q) ||
          h.relatedRecord.toLowerCase().includes(q))
    )
    .slice(0, 2);

  const matchedFiles = sharedFiles
    .filter(
      (f) =>
        q &&
        (f.name.toLowerCase().includes(q) ||
          f.relatedRecord.toLowerCase().includes(q))
    )
    .slice(0, 2);

  const matchedMessages = messages
    .filter(
      (m) =>
        q &&
        (m.body.toLowerCase().includes(q) ||
          (m.relatedRecordId || '').toLowerCase().includes(q))
    )
    .slice(0, 2);

  const go = (path: string) => {
    setGlobalSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#172B3A]/50 pt-16 px-4 backdrop-blur-[1px]"
      onClick={() => setGlobalSearchOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[#E3E8ED] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E3E8ED] px-4 py-3">
          <Search className="h-4 w-4 text-[#667085]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Job Card, Product, Customer, Order, Machine..."
            className="flex-1 text-sm text-[#17212B] placeholder:text-[#667085] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setGlobalSearchOpen(false)}
            className="rounded p-1 text-[#667085] hover:bg-[#F6F8FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {matchedJobs.length > 0 && (
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                Job Cards
              </p>
              {matchedJobs.map((jc) => (
                <button
                  key={jc.id}
                  type="button"
                  onClick={() => go(`/production/job-cards/${jc.id}`)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <ClipboardList className="h-4 w-4 text-[#167C80]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">
                        {jc.number} · {jc.productName}
                      </p>
                      <p className="text-xs text-[#667085]">
                        {jc.customer} · {jc.machine} · Operator: {jc.operator}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#667085]">{jc.status}</span>
                </button>
              ))}
            </div>
          )}

          {matchedProducts.length > 0 && (
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                Products
              </p>
              {matchedProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => go(`/products/${p.id}`)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <Package className="h-4 w-4 text-[#172B3A]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">{p.name}</p>
                      <p className="text-xs text-[#667085]">
                        {p.code} · {p.customer}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{p.productionStatus}</span>
                </button>
              ))}
            </div>
          )}

          {matchedOrders.length > 0 && (
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                Production Orders
              </p>
              {matchedOrders.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => go('/production/orders')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <FileSpreadsheet className="h-4 w-4 text-[#2563EB]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">
                        {o.orderNumber} · {o.productName}
                      </p>
                      <p className="text-xs text-[#667085]">{o.customer}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{o.status}</span>
                </button>
              ))}
            </div>
          )}

          {matchedInspections.length > 0 && (
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                QC Inspections
              </p>
              {matchedInspections.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  onClick={() => go(`/quality/inspection/${i.id}`)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#D97706]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">
                        {i.inspectionNumber} ({i.jobCardNumber})
                      </p>
                      <p className="text-xs text-[#667085]">{i.productName}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{i.status}</span>
                </button>
              ))}
            </div>
          )}

          {(matchedTasks.length > 0 ||
            matchedHandoffs.length > 0 ||
            matchedFiles.length > 0 ||
            matchedMessages.length > 0) && (
            <div>
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                Collaboration &amp; Files
              </p>
              {matchedTasks.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => go('/communication/tasks')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckSquare className="h-4 w-4 text-[#167C80]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">{t.title}</p>
                      <p className="text-xs text-[#667085]">
                        Task · {t.relatedRecord || t.department}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{t.status}</span>
                </button>
              ))}
              {matchedHandoffs.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => go('/communication/handoffs')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <ArrowRightLeft className="h-4 w-4 text-[#D97706]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">
                        {h.handoffNumber} · {h.relatedRecord}
                      </p>
                      <p className="text-xs text-[#667085]">
                        {h.fromDepartment} → {h.toDepartment}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{h.status}</span>
                </button>
              ))}
              {matchedFiles.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => go('/communication/files')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#172B3A]" />
                    <div>
                      <p className="text-sm font-medium text-[#17212B]">
                        {f.name} ({f.version})
                      </p>
                      <p className="text-xs text-[#667085]">{f.relatedRecord}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085]">{f.category}</span>
                </button>
              ))}
              {matchedMessages.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => go('/communication')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#167C80]" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#17212B] truncate">
                        {m.body}
                      </p>
                      <p className="text-xs text-[#667085]">
                        {m.senderName} · {m.relatedRecordId || m.department}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#667085] shrink-0">{m.timestamp}</span>
                </button>
              ))}
            </div>
          )}

          {matchedJobs.length === 0 &&
            matchedProducts.length === 0 &&
            matchedOrders.length === 0 &&
            matchedInspections.length === 0 && (
              <p className="py-8 text-center text-sm text-[#667085]">
                No matching records found for "{query}"
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
