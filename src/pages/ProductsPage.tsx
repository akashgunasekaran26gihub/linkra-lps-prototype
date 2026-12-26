import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Package, Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CUSTOMERS } from '../mock/customers';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { Tabs } from '../components/ui/Tabs';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';

export const ProductsPage: React.FC = () => {
  const { products, addProduct } = useAppState();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'all';

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [addOpen, setAddOpen] = useState(false);

  const [newCode, setNewCode] = useState('LNK-AVS-800');
  const [newName, setNewName] = useState('AVS 8.0 mm²');
  const [newCategory, setNewCategory] = useState('Automotive Power Cable');
  const [newSpec, setNewSpec] = useState('JIS C 3406 Class B');
  const [newCustomer, setNewCustomer] = useState(CUSTOMERS[0].name);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (activeTab === 'approvals' && p.productionStatus !== 'Pending Approval' && p.productionStatus !== 'In Review') {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.code.toLowerCase().includes(q) &&
        !p.customer.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (statusFilter !== 'All' && p.productionStatus !== statusFilter) return false;
      return true;
    });
  }, [products, search, categoryFilter, statusFilter, activeTab]);

  const handleAddProduct = () => {
    addProduct({
      id: `prod-${Date.now()}`,
      code: newCode,
      name: newName,
      category: newCategory,
      specification: newSpec,
      customer: newCustomer,
      standardQty: 500,
      unit: 'KG',
      activeJobCards: 0,
      productionStatus: 'Pending Approval',
      conductorSize: '8.0 mm² Cu',
      insulationType: 'PVC Heat Resistant',
      voltageRating: '60V DC',
      standardDiameter: '4.60 ± 0.08 mm',
    });
    setAddOpen(false);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Products"
        subtitle="Manage cable specifications, categories, and customer product approvals"
        breadcrumbs={[{ label: 'Products' }]}
        actions={
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        }
      />

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'all' ? {} : { tab })}
        tabs={[
          { key: 'all', label: 'All Products', count: products.length },
          { key: 'categories', label: 'Categories', count: categories.length },
          { key: 'specifications', label: 'Specifications' },
          {
            key: 'approvals',
            label: 'Pending Approvals',
            count: products.filter(
              (p) =>
                p.productionStatus === 'Pending Approval' ||
                p.productionStatus === 'In Review'
            ).length,
          },
        ]}
      />

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search product code, name, or customer...',
        }}
        filters={[
          {
            key: 'category',
            label: 'Category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: categories.map((c) => ({ label: c, value: c })),
          },
          {
            key: 'status',
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: ['Active', 'Pending Approval', 'In Review'].map((s) => ({
              label: s,
              value: s,
            })),
          },
        ]}
        onReset={() => {
          setSearch('');
          setCategoryFilter('All');
          setStatusFilter('All');
        }}
      />

      {activeTab === 'categories' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat).length;
            return (
              <div
                key={cat}
                onClick={() => {
                  setCategoryFilter(cat);
                  setSearchParams({});
                }}
                className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-5 hover:border-[#167C80] transition-colors"
              >
                <p className="text-sm font-semibold text-[#17212B]">{cat}</p>
                <p className="mt-1 text-xs text-[#667085]">
                  {count} product{count === 1 ? '' : 's'} registered
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => navigate(`/products/${p.id}`)}
              className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-5 hover:border-[#167C80]/50 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F8FA] text-[#172B3A] border border-[#E3E8ED]">
                      <Package className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#167C80]">
                        {p.code}
                      </span>
                      <h3 className="text-sm font-semibold text-[#17212B]">
                        {p.name}
                      </h3>
                    </div>
                  </div>
                  <StatusBadge status={p.productionStatus} />
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-[#667085]">
                  <p>
                    <strong className="text-[#17212B]">Category:</strong> {p.category}
                  </p>
                  <p>
                    <strong className="text-[#17212B]">Specification:</strong>{' '}
                    {p.specification}
                  </p>
                  <p>
                    <strong className="text-[#17212B]">Customer:</strong> {p.customer}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E3E8ED] pt-3 text-xs">
                <span className="text-[#667085]">
                  Active Job Cards:{' '}
                  <strong className="text-[#172B3A]">{p.activeJobCards}</strong>
                </span>
                <span className="font-medium text-[#167C80]">View details →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Product"
        footer={
          <>
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAddProduct}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Save Product
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Product Code
              </label>
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Product Name
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Category
            </label>
            <input
              type="text"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Specification
            </label>
            <input
              type="text"
              value={newSpec}
              onChange={(e) => setNewSpec(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Primary Customer
            </label>
            <select
              value={newCustomer}
              onChange={(e) => setNewCustomer(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
            >
              {CUSTOMERS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
};
