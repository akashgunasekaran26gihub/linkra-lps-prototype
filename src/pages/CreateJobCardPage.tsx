import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CUSTOMERS } from '../mock/customers';
import { PageHeader } from '../components/ui/PageHeader';
import { JobCard, PriorityLevel, WorkCenterName } from '../types/lps';

export const CreateJobCardPage: React.FC = () => {
  const { products, productionOrders, rawMaterials, addJobCard, jobCards } =
    useAppState();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(CUSTOMERS[0].name);
  const [productId, setProductId] = useState(products[0].id);
  const [productionOrder, setProductionOrder] = useState(
    productionOrders[0].orderNumber
  );
  const [quantity, setQuantity] = useState(1000);
  const [priority, setPriority] = useState<PriorityLevel>('High');
  const [targetDate, setTargetDate] = useState('Today, 18:00');

  const [workCenter, setWorkCenter] = useState<WorkCenterName>('Drawing');
  const [machine, setMachine] = useState('DRW-MULTI-01');
  const [process, setProcess] = useState('Copper Drawing & Annealing');
  const [shift, setShift] = useState<JobCard['shift']>('Shift A (06:00-14:00)');

  const [supervisor, setSupervisor] = useState('Priya Nair');
  const [operator, setOperator] = useState('Ravi');

  const [selectedMaterials, setSelectedMaterials] = useState([
    { materialId: rawMaterials[0].id, required: 550 },
    { materialId: rawMaterials[1].id, required: 300 },
  ]);

  const [operations, setOperations] = useState<
    { name: WorkCenterName; plannedMinutes: number }[]
  >([
    { name: 'Drawing', plannedMinutes: 120 },
    { name: 'Extrusion', plannedMinutes: 150 },
    { name: 'Testing', plannedMinutes: 60 },
  ]);

  const handleSubmit = (mode: 'Draft' | 'Approved') => {
    const product = products.find((p) => p.id === productId) || products[0];
    const nextNum = 1032 + jobCards.length;
    const newJc: JobCard = {
      id: `jc-${nextNum}`,
      number: `JC-${nextNum}`,
      productionOrder,
      customer,
      productId: product.id,
      productName: product.name,
      operation: operations[0]?.name || workCenter,
      workCenter,
      machine,
      plannedQty: Number(quantity) || 500,
      producedQty: 0,
      rejectedQty: 0,
      unit: product.unit,
      progress: 0,
      efficiency: 0,
      status: mode === 'Draft' ? 'Draft' : 'Approved',
      lifecycleStage: mode === 'Draft' ? 'Draft' : 'Approved',
      priority,
      supervisor,
      operator,
      shift,
      targetDate,
      startTimeHour: 10,
      durationHours: 3,
      notes: process,
      operations: operations.map((op, i) => ({
        id: `op-new-${i}`,
        seq: i + 1,
        name: op.name,
        machine,
        status: 'Pending',
        plannedMinutes: op.plannedMinutes,
        operator,
      })),
      materials: selectedMaterials.map((sm) => {
        const mat = rawMaterials.find((r) => r.id === sm.materialId) || rawMaterials[0];
        return {
          materialId: mat.id,
          materialName: mat.name,
          code: mat.code,
          unit: mat.unit,
          required: sm.required,
          issued: 0,
          consumed: 0,
          remaining: sm.required,
        };
      }),
      attachments: [],
    };
    addJobCard(newJc);
    navigate(`/production/job-cards/${newJc.id}`);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title="Create Job Card"
        subtitle="Structured production work order for shop-floor execution"
        breadcrumbs={[
          { label: 'Production', to: '/production/overview' },
          { label: 'Job Cards', to: '/production/job-cards' },
          { label: 'Create' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => navigate('/production/job-cards')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Cancel
          </button>
        }
      />

      {/* Section 1: Basic Information */}
      <section className="rounded-lg border border-[#E3E8ED] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#17212B]">
          1. Basic Information
        </h2>
        <p className="text-xs text-[#667085]">
          Customer order linkage, product specification, and target quantity
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Customer
            </label>
            <select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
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
              className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.code})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Production Order
            </label>
            <select
              value={productionOrder}
              onChange={(e) => setProductionOrder(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
            >
              {productionOrders.map((po) => (
                <option key={po.id} value={po.orderNumber}>
                  {po.orderNumber}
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
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono focus:border-[#167C80] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as PriorityLevel)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
            >
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Target Date
            </label>
            <input
              type="text"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm focus:border-[#167C80] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Production & Assignment */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#17212B]">2. Production</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Work Center
              </label>
              <select
                value={workCenter}
                onChange={(e) => setWorkCenter(e.target.value as WorkCenterName)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
              >
                {['Extrusion', 'Drawing', 'Cutting', 'Testing', 'Packaging'].map(
                  (w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Machine
              </label>
              <select
                value={machine}
                onChange={(e) => setMachine(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm font-mono focus:border-[#167C80] focus:outline-none"
              >
                <option value="DRW-MULTI-01">DRW-MULTI-01</option>
                <option value="EXT-LINE-01">EXT-LINE-01</option>
                <option value="EXT-LINE-02">EXT-LINE-02</option>
                <option value="CUT-AUTO-03">CUT-AUTO-03</option>
                <option value="TST-SPARK-01">TST-SPARK-01</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Process
              </label>
              <input
                type="text"
                value={process}
                onChange={(e) => setProcess(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm focus:border-[#167C80] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Shift
              </label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as JobCard['shift'])}
                className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
              >
                <option value="Shift A (06:00-14:00)">Shift A (06:00-14:00)</option>
                <option value="Shift B (14:00-22:00)">Shift B (14:00-22:00)</option>
                <option value="Shift C (22:00-06:00)">Shift C (22:00-06:00)</option>
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#17212B]">3. Assignment</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Supervisor
              </label>
              <select
                value={supervisor}
                onChange={(e) => setSupervisor(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
              >
                <option value="Priya Nair">Priya Nair</option>
                <option value="Akash Sharma">Akash Sharma</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Operator
              </label>
              <select
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] bg-white px-3 text-sm focus:border-[#167C80] focus:outline-none"
              >
                <option value="Ravi">Ravi Krishnan</option>
                <option value="Arun">Arun Prakash</option>
                <option value="Kumar">Kumaravel S</option>
              </select>
            </div>
          </div>
        </section>
      </div>

      {/* Section 4 & 5: Materials & Operations */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#17212B]">
              4. Required Materials
            </h2>
            <button
              type="button"
              onClick={() =>
                setSelectedMaterials((prev) => [
                  ...prev,
                  { materialId: rawMaterials[2].id, required: 100 },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#167C80] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Material
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {selectedMaterials.map((sm, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <select
                  value={sm.materialId}
                  onChange={(e) =>
                    setSelectedMaterials((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, materialId: e.target.value } : item
                      )
                    )
                  }
                  className="h-9 flex-1 rounded-md border border-[#E3E8ED] bg-white px-2.5 text-xs focus:border-[#167C80] focus:outline-none"
                >
                  {rawMaterials.map((rm) => (
                    <option key={rm.id} value={rm.id}>
                      {rm.name} ({rm.unit})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={sm.required}
                  onChange={(e) =>
                    setSelectedMaterials((prev) =>
                      prev.map((item, i) =>
                        i === idx
                          ? { ...item, required: Number(e.target.value) }
                          : item
                      )
                    )
                  }
                  className="h-9 w-24 rounded-md border border-[#E3E8ED] px-2.5 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMaterials((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="p-1.5 text-[#667085] hover:text-[#DC2626]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#17212B]">
              5. Operations Sequence
            </h2>
            <button
              type="button"
              onClick={() =>
                setOperations((prev) => [
                  ...prev,
                  { name: 'Packaging', plannedMinutes: 45 },
                ])
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#167C80] hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Step
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {operations.map((op, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#172B3A] text-[11px] font-bold text-white">
                  {idx + 1}
                </span>
                <select
                  value={op.name}
                  onChange={(e) =>
                    setOperations((prev) =>
                      prev.map((item, i) =>
                        i === idx
                          ? { ...item, name: e.target.value as WorkCenterName }
                          : item
                      )
                    )
                  }
                  className="h-9 flex-1 rounded-md border border-[#E3E8ED] bg-white px-2.5 text-xs"
                >
                  {['Extrusion', 'Drawing', 'Cutting', 'Testing', 'Packaging'].map(
                    (w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    )
                  )}
                </select>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={op.plannedMinutes}
                    onChange={(e) =>
                      setOperations((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, plannedMinutes: Number(e.target.value) }
                            : item
                        )
                      )
                    }
                    className="h-9 w-20 rounded-md border border-[#E3E8ED] px-2.5 text-xs font-mono"
                  />
                  <span className="text-xs text-[#667085]">min</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-end gap-3 rounded-lg border border-[#E3E8ED] bg-white p-4">
        <button
          type="button"
          onClick={() => handleSubmit('Draft')}
          className="h-9 rounded-lg border border-[#E3E8ED] bg-white px-4 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
        >
          Save Draft
        </button>
        <button
          type="button"
          onClick={() => handleSubmit('Approved')}
          className="h-9 rounded-lg bg-[#D71920] px-5 text-xs font-semibold text-white hover:bg-[#B8141A] shadow-sm"
        >
          Submit for Approval
        </button>
      </div>
    </div>
  );
};
