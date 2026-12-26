import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, RotateCcw, XOctagon } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { ContextualDiscussion } from '../components/collaboration/ContextualDiscussion';
import { ImageAnnotatorModal } from '../components/collaboration/ImageAnnotatorModal';
import { SharedFileRecord } from '../types/collaboration';

export const QCDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { inspections, updateInspectionStatus, sharedFiles } = useAppState();
  const [remarks, setRemarks] = useState('');
  const [annotatingFile, setAnnotatingFile] =
    useState<SharedFileRecord | null>(null);

  const inspection = inspections.find((i) => i.id === id) || inspections[0];

  if (!inspection) {
    return (
      <EmptyState
        title="Inspection not found"
        action={
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="rounded-lg bg-[#172B3A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to QC Dashboard
          </button>
        }
      />
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <PageHeader
        title={`${inspection.inspectionNumber} — ${inspection.jobCardNumber}`}
        subtitle={`${inspection.productName} · ${inspection.inspectionType} · Assigned to ${inspection.assignedQC}`}
        breadcrumbs={[
          { label: 'Quality', to: '/quality' },
          { label: inspection.inspectionNumber },
        ]}
        badge={<StatusBadge status={inspection.status} size="md" />}
        actions={
          <button
            type="button"
            onClick={() => navigate('/quality')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        }
      />

      {/* Job Card Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Job Card</p>
          <button
            type="button"
            onClick={() => navigate(`/production/job-cards/${inspection.jobCardId}`)}
            className="mt-1 font-mono text-sm font-bold text-[#167C80] hover:underline"
          >
            {inspection.jobCardNumber}
          </button>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Product</p>
          <p className="mt-1 text-sm font-semibold text-[#17212B]">
            {inspection.productName}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Batch Quantity</p>
          <p className="mt-1 font-mono text-sm font-semibold">
            {inspection.quantity.toLocaleString()} {inspection.unit}
          </p>
        </div>
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-4">
          <p className="text-xs text-[#667085]">Created</p>
          <p className="mt-1 text-sm font-medium">{inspection.createdAt}</p>
        </div>
      </div>

      {/* Inspection Parameters Table */}
      <div className="overflow-hidden rounded-lg border border-[#E3E8ED] bg-white">
        <div className="border-b border-[#E3E8ED] px-5 py-3.5">
          <h2 className="text-sm font-semibold text-[#17212B]">
            Inspection Parameters
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E3E8ED] bg-[#F6F8FA] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                <th className="px-5 py-3">Parameter</th>
                <th className="px-5 py-3">Standard</th>
                <th className="px-5 py-3">Actual</th>
                <th className="px-5 py-3">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E8ED]">
              {inspection.parameters.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3.5 font-medium text-[#17212B]">
                    {p.parameter}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-[#667085]">
                    {p.standard}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#17212B]">
                    {p.actual}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={p.result} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Remarks & Actions */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#667085] mb-1.5">
            Inspector Remarks
          </label>
          <textarea
            rows={2}
            value={remarks || inspection.remarks || ''}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Enter inspection findings or rework instructions..."
            className="w-full rounded-lg border border-[#E3E8ED] p-3 text-sm focus:border-[#167C80] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E3E8ED] pt-4">
          <button
            type="button"
            onClick={() => updateInspectionStatus(inspection.id, 'Failed', remarks || undefined)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 px-4 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors"
          >
            <XOctagon className="h-3.5 w-3.5" />
            Reject
          </button>
          <button
            type="button"
            onClick={() => updateInspectionStatus(inspection.id, 'Rework', remarks || undefined)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D97706]/30 bg-[#D97706]/10 px-4 text-xs font-semibold text-[#B45309] hover:bg-[#D97706] hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Send to Rework
          </button>
          <button
            type="button"
            onClick={() => updateInspectionStatus(inspection.id, 'Passed', remarks || undefined)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16A34A] px-5 text-xs font-semibold text-white hover:bg-[#15803D] shadow-xs"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Approve
          </button>
        </div>
      </div>

      {/* Defect Images & Quality Annotations */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#17212B]">
              Defect Images &amp; Annotations
            </h2>
            <p className="text-xs text-[#667085]">
              Click any inspection image to mark defect areas for Production rework
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {sharedFiles
            .filter((f) => f.isImage)
            .slice(0, 2)
            .map((img) => (
              <div
                key={img.id}
                onClick={() => setAnnotatingFile(img)}
                className="cursor-pointer rounded-lg border border-[#E3E8ED] p-3 hover:border-[#167C80] transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {img.previewUrl && (
                    <img
                      src={img.previewUrl}
                      alt={img.name}
                      className="h-14 w-20 rounded object-cover border border-[#E3E8ED]"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#17212B]">
                      {img.name}
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      {img.annotations?.length || 0} annotation(s) · {img.relatedRecord}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded border border-[#E3E8ED] px-2.5 py-1 text-xs font-semibold text-[#167C80] shrink-0">
                  <Eye className="h-3.5 w-3.5" />
                  Annotate
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Contextual QC Discussion */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
        <ContextualDiscussion
          relatedRecordId={inspection.jobCardNumber}
          relatedRecordLink={`/quality/inspection/${inspection.id}`}
          title={`Quality & Rework Discussion (${inspection.inspectionNumber})`}
        />
      </div>

      <ImageAnnotatorModal
        file={
          annotatingFile
            ? sharedFiles.find((sf) => sf.id === annotatingFile.id) || annotatingFile
            : null
        }
        onClose={() => setAnnotatingFile(null)}
      />
    </div>
  );
};
