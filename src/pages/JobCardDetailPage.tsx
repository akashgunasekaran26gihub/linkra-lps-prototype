import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  FileText,
  MoreHorizontal,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusBadge } from '../components/ui/StatusBadge';
import { PriorityBadge } from '../components/ui/PriorityBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Tabs } from '../components/ui/Tabs';
import { Timeline } from '../components/ui/Timeline';
import { ConfirmationDialog } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';
import { JobCardLifecycleStage } from '../types/lps';

const LIFECYCLE_STAGES: JobCardLifecycleStage[] = [
  'Draft',
  'Approved',
  'Scheduled',
  'Assigned',
  'In Progress',
  'Completed',
  'QC',
  'Closed',
];

export const JobCardDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    jobCards,
    updateJobCardStatus,
    inspections,
    activities,
    tasks,
    handoffs,
    messages,
    showToast,
  } = useAppState();

  const [activeTab, setActiveTab] = useState('overview');
  const [confirmComplete, setConfirmComplete] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const jobCard = jobCards.find(
    (j) => j.id === id || j.number.toLowerCase() === id?.toLowerCase()
  );

  if (!jobCard) {
    return (
      <EmptyState
        title="Job Card not found"
        description={`No job card matching "${id}" exists in the current workspace.`}
        action={
          <button
            type="button"
            onClick={() => navigate('/production/job-cards')}
            className="rounded-lg bg-[#172B3A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Job Cards
          </button>
        }
      />
    );
  }

  const currentStageIndex = LIFECYCLE_STAGES.indexOf(jobCard.lifecycleStage);
  const linkedInspection = inspections.find(
    (i) => i.id === jobCard.inspectionId || i.jobCardId === jobCard.id
  );
  const jobActivities = activities.filter(
    (a) => a.entityId === jobCard.number || a.summary.includes(jobCard.number)
  );
  const jobTasks = tasks.filter((t) => t.relatedRecord === jobCard.number);
  const jobHandoffs = handoffs.filter((h) => h.relatedRecord === jobCard.number);
  const jobMsgCount = messages.filter(
    (m) => m.relatedRecordId === jobCard.number
  ).length;

  const remainingQty = Math.max(0, jobCard.plannedQty - jobCard.producedQty);
  const isPaused = jobCard.status === 'Paused';

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${jobCard.number} — ${jobCard.productName}`}
        subtitle={`Production Order ${jobCard.productionOrder} · Customer: ${jobCard.customer}`}
        breadcrumbs={[
          { label: 'Production', to: '/production/overview' },
          { label: 'Job Cards', to: '/production/job-cards' },
          { label: jobCard.number },
        ]}
        badge={
          <div className="flex items-center gap-2">
            <StatusBadge status={jobCard.status} size="md" />
            <PriorityBadge priority={jobCard.priority} />
          </div>
        }
        actions={
          <div className="relative flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/production/job-cards')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            <button
              type="button"
              onClick={() =>
                updateJobCardStatus(
                  jobCard.id,
                  isPaused ? 'In Progress' : 'Paused',
                  'In Progress'
                )
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3.5 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#167C80]" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#D97706]" />
                  Pause
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setConfirmComplete(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A] shadow-xs"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Complete
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((o) => !o)}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-semibold text-[#17212B] hover:bg-[#F6F8FA]"
              >
                <MoreHorizontal className="h-4 w-4" />
                More
              </button>
              {moreOpen && (
                <div className="absolute right-0 mt-1.5 w-48 rounded-lg border border-[#E3E8ED] bg-white p-1 shadow-lg z-30">
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      updateJobCardStatus(jobCard.id, 'QC Pending', 'QC');
                    }}
                    className="w-full rounded px-3 py-2 text-left text-xs hover:bg-[#F6F8FA]"
                  >
                    Send to QC Inspection
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      updateJobCardStatus(jobCard.id, 'Rework', 'QC');
                    }}
                    className="w-full rounded px-3 py-2 text-left text-xs hover:bg-[#F6F8FA]"
                  >
                    Flag for Rework
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMoreOpen(false);
                      showToast(`Job Card ${jobCard.number} traveler PDF generated`);
                    }}
                    className="w-full rounded px-3 py-2 text-left text-xs hover:bg-[#F6F8FA]"
                  >
                    Print Traveler Sheet
                  </button>
                </div>
              )}
            </div>
          </div>
        }
      />

      {/* Horizontal Lifecycle */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Job Card Lifecycle
          </p>
          <span className="text-xs font-medium text-[#167C80]">
            Current Stage: {jobCard.lifecycleStage}
          </span>
        </div>
        <div className="flex items-center overflow-x-auto pb-1">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            return (
              <React.Fragment key={stage}>
                <div className="flex flex-col items-center shrink-0 min-w-[84px]">
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                      isCompleted
                        ? 'border-[#16A34A] bg-[#16A34A] text-white'
                        : isCurrent
                        ? 'border-[#167C80] bg-[#167C80] text-white ring-4 ring-[#167C80]/15'
                        : 'border-[#E3E8ED] bg-[#F6F8FA] text-[#667085]'
                    }`}
                  >
                    {isCompleted ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] font-medium whitespace-nowrap ${
                      isCurrent
                        ? 'font-semibold text-[#172B3A]'
                        : isCompleted
                        ? 'text-[#16A34A]'
                        : 'text-[#667085]'
                    }`}
                  >
                    {stage}
                  </span>
                </div>
                {idx < LIFECYCLE_STAGES.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 min-w-[20px] -mt-4 ${
                      idx < currentStageIndex ? 'bg-[#16A34A]' : 'bg-[#E3E8ED]'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 3 Information Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Production Information */}
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Production Information
          </h3>
          <dl className="mt-3.5 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Production Order</dt>
              <dd className="font-mono font-semibold text-[#172B3A]">
                {jobCard.productionOrder}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Customer</dt>
              <dd className="font-medium text-[#17212B] text-right">{jobCard.customer}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Product</dt>
              <dd className="font-medium text-[#17212B]">{jobCard.productName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Planned Quantity</dt>
              <dd className="font-mono font-semibold">
                {jobCard.plannedQty.toLocaleString()} {jobCard.unit}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Target Date</dt>
              <dd className="font-medium">{jobCard.targetDate}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Priority</dt>
              <dd>
                <PriorityBadge priority={jobCard.priority} />
              </dd>
            </div>
          </dl>
        </div>

        {/* Assignment */}
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Assignment
          </h3>
          <dl className="mt-3.5 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Work Center</dt>
              <dd className="font-medium text-[#17212B]">{jobCard.workCenter}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Machine</dt>
              <dd className="font-mono font-semibold text-[#167C80]">
                {jobCard.machine}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Supervisor</dt>
              <dd className="font-medium">{jobCard.supervisor}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Operator</dt>
              <dd className="font-medium">{jobCard.operator}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#667085]">Shift</dt>
              <dd className="text-xs font-medium text-[#17212B]">{jobCard.shift}</dd>
            </div>
          </dl>
        </div>

        {/* Progress */}
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
              Progress
            </h3>
            <span className="font-mono text-sm font-bold text-[#167C80]">
              {jobCard.progress}%
            </span>
          </div>
          <div className="mt-3">
            <ProgressBar value={jobCard.progress} height="md" color="teal" />
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#667085]">Planned</dt>
              <dd className="font-mono font-medium">
                {jobCard.plannedQty.toLocaleString()} {jobCard.unit}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Produced</dt>
              <dd className="font-mono font-semibold text-[#167C80]">
                {jobCard.producedQty.toLocaleString()} {jobCard.unit}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Remaining</dt>
              <dd className="font-mono font-medium">
                {remainingQty.toLocaleString()} {jobCard.unit}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Rejected</dt>
              <dd className="font-mono font-semibold text-[#DC2626]">
                {jobCard.rejectedQty.toLocaleString()} {jobCard.unit}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#667085]">Efficiency</dt>
              <dd className="font-mono font-semibold text-[#16A34A]">
                {jobCard.efficiency}%
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white">
        <div className="px-5 pt-2">
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { key: 'overview', label: 'Overview' },
              { key: 'operations', label: 'Operations', count: jobCard.operations.length },
              { key: 'materials', label: 'Materials', count: jobCard.materials.length },
              { key: 'quality', label: 'Quality' },
              { key: 'attachments', label: 'Attachments', count: jobCard.attachments.length },
              { key: 'discussion', label: 'Discussion', count: jobMsgCount },
              { key: 'tasks', label: 'Tasks', count: jobTasks.length },
              { key: 'handoffs', label: 'Handoffs', count: jobHandoffs.length },
              { key: 'activity', label: 'Activity', count: jobActivities.length },
            ]}
          />
        </div>

        <div className="p-5">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
                  Supervisor Instructions & Notes
                </h4>
                <p className="mt-1.5 text-sm text-[#17212B]">
                  {jobCard.notes ||
                    'Standard operating procedure applies. Verify line clearance and drum labeling prior to shift handover.'}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#E3E8ED] p-4">
                  <p className="text-xs text-[#667085]">Current Operation</p>
                  <p className="mt-1 text-base font-semibold text-[#17212B]">
                    {jobCard.operation}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E3E8ED] p-4">
                  <p className="text-xs text-[#667085]">Linked QC Inspection</p>
                  <p className="mt-1 text-base font-semibold text-[#167C80]">
                    {linkedInspection ? linkedInspection.inspectionNumber : 'Pending Creation'}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E3E8ED] p-4">
                  <p className="text-xs text-[#667085]">Material Readiness</p>
                  <p className="mt-1 text-base font-semibold text-[#16A34A]">
                    {jobCard.materials.length > 0 ? 'Issued to Line' : 'Not Allocated'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'operations' && (
            <div className="space-y-3">
              {jobCard.operations.map((op) => (
                <div
                  key={op.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#172B3A] text-xs font-bold text-white">
                      {op.seq}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#17212B]">
                        {op.name}
                      </p>
                      <p className="text-xs text-[#667085]">
                        Machine: <span className="font-mono">{op.machine}</span> · Operator: {op.operator}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#667085]">
                      {op.actualMinutes ? `${op.actualMinutes}m` : '—'} / {op.plannedMinutes}m
                    </span>
                    <StatusBadge status={op.status} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E8ED] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                    <th className="pb-2.5">Material</th>
                    <th className="pb-2.5 text-right">Required</th>
                    <th className="pb-2.5 text-right">Issued</th>
                    <th className="pb-2.5 text-right">Consumed</th>
                    <th className="pb-2.5 text-right">Remaining</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8ED]">
                  {jobCard.materials.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-[#667085]">
                        No materials allocated yet.
                      </td>
                    </tr>
                  ) : (
                    jobCard.materials.map((m) => (
                      <tr key={m.materialId}>
                        <td className="py-3">
                          <p className="font-medium text-[#17212B]">{m.materialName}</p>
                          <p className="font-mono text-xs text-[#667085]">{m.code}</p>
                        </td>
                        <td className="py-3 text-right font-mono">
                          {m.required} {m.unit}
                        </td>
                        <td className="py-3 text-right font-mono">
                          {m.issued} {m.unit}
                        </td>
                        <td className="py-3 text-right font-mono text-[#167C80]">
                          {m.consumed} {m.unit}
                        </td>
                        <td className="py-3 text-right font-mono font-semibold">
                          {m.remaining} {m.unit}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="space-y-4">
              {linkedInspection ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-4">
                    <div>
                      <p className="text-xs text-[#667085]">Inspection Record</p>
                      <p className="text-sm font-semibold text-[#17212B]">
                        {linkedInspection.inspectionNumber} · {linkedInspection.inspectionType}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <StatusBadge status={linkedInspection.status} />
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/quality/inspection/${linkedInspection.id}`)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A4F]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Open QC Inspection
                      </button>
                    </div>
                  </div>
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E3E8ED] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                        <th className="pb-2">Parameter</th>
                        <th className="pb-2">Standard</th>
                        <th className="pb-2">Actual</th>
                        <th className="pb-2">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3E8ED]">
                      {linkedInspection.parameters.map((p) => (
                        <tr key={p.id}>
                          <td className="py-2.5 font-medium">{p.parameter}</td>
                          <td className="py-2.5 font-mono text-xs text-[#667085]">
                            {p.standard}
                          </td>
                          <td className="py-2.5 font-mono text-xs">{p.actual}</td>
                          <td className="py-2.5">
                            <StatusBadge status={p.result} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              ) : (
                <EmptyState
                  title="No QC inspection logged yet"
                  description="Quality inspection will be generated once production reaches testing or completion."
                />
              )}
            </div>
          )}

          {activeTab === 'attachments' && (
            <div className="space-y-2.5">
              {jobCard.attachments.length === 0 ? (
                <EmptyState
                  title="No attachments"
                  description="Specification sheets, drum labels, and test reports attached to this job card appear here."
                />
              ) : (
                jobCard.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between rounded-lg border border-[#E3E8ED] p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[#167C80]" />
                      <div>
                        <p className="text-sm font-medium text-[#17212B]">
                          {att.name}
                        </p>
                        <p className="text-xs text-[#667085]">
                          {att.type} · {att.size} · Uploaded by {att.uploadedBy} ({att.uploadedAt})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => showToast(`Opened preview for ${att.name}`)}
                      className="rounded-md border border-[#E3E8ED] px-3 py-1 text-xs font-medium hover:bg-[#F6F8FA]"
                    >
                      View
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'discussion' && (
            <ContextualDiscussion
              relatedRecordId={jobCard.number}
              relatedRecordLink={`/production/job-cards/${jobCard.id}`}
              title={`${jobCard.number} — Department Discussion`}
            />
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-3">
              {jobTasks.length === 0 ? (
                <EmptyState
                  title="No tasks linked to this Job Card"
                  description="Create a task directly from any Discussion message or in Collaboration → Tasks."
                />
              ) : (
                jobTasks.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] p-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#17212B]">{t.title}</p>
                      <p className="text-xs text-[#667085]">
                        Assigned: {t.assignedTo} ({t.department}) · Due: {t.dueDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <PriorityBadge priority={t.priority} />
                      <StatusBadge status={t.status} />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'handoffs' && (
            <div className="space-y-3">
              {jobHandoffs.length === 0 ? (
                <EmptyState
                  title="No department handoffs recorded"
                  description="Handoffs between Production, Quality, and Store for this Job Card appear here."
                />
              ) : (
                jobHandoffs.map((h) => (
                  <div
                    key={h.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] p-3.5"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#172B3A]">
                        {h.handoffNumber} · {h.fromDepartment} → {h.toDepartment}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-[#17212B]">
                        {h.reason}
                      </p>
                      <p className="text-xs text-[#667085]">
                        Owner: {h.currentOwner} · Next: {h.nextAction}
                      </p>
                    </div>
                    <StatusBadge status={h.status} />
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'activity' && <Timeline items={jobActivities} />}
        </div>
      </div>

      <ConfirmationDialog
        open={confirmComplete}
        onClose={() => setConfirmComplete(false)}
        onConfirm={() => updateJobCardStatus(jobCard.id, 'QC Pending', 'QC')}
        title={`Complete ${jobCard.number}?`}
        message="Marking this Job Card complete will advance it to QC Pending for quality inspection sign-off."
        confirmLabel="Mark Complete & Send to QC"
      />
    </div>
  );
};
