import React, { useState } from 'react';
import { ArrowUpRight, Circle, MapPin, Plus, Square } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { ImageAnnotation, SharedFileRecord } from '../../types/collaboration';
import { Modal } from '../ui/Modal';

interface ImageAnnotatorModalProps {
  file: SharedFileRecord | null;
  onClose: () => void;
}

export const ImageAnnotatorModal: React.FC<ImageAnnotatorModalProps> = ({
  file,
  onClose,
}) => {
  const { addImageAnnotation } = useAppState();
  const [shape, setShape] = useState<ImageAnnotation['shape']>('rectangle');
  const [placingMode, setPlacingMode] = useState(false);
  const [draftPoint, setDraftPoint] = useState<{ x: number; y: number } | null>(
    null
  );
  const [locationText, setLocationText] = useState('Connector area');
  const [severity, setSeverity] = useState<'High' | 'Medium' | 'Low'>('High');
  const [comment, setComment] = useState('');

  if (!file) return null;

  const annotations = file.annotations || [];

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!placingMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setDraftPoint({ x, y });
  };

  const handleSaveAnnotation = () => {
    if (!draftPoint) return;
    addImageAnnotation(file.id, {
      shape,
      x: draftPoint.x,
      y: draftPoint.y,
      width: 14,
      height: 14,
      label: `Defect #${annotations.length + 1}`,
      location: locationText || 'General surface',
      severity,
      comment: comment.trim() || 'Defect marked during QC inspection.',
    });
    setDraftPoint(null);
    setComment('');
    setPlacingMode(false);
  };

  return (
    <Modal
      open={Boolean(file)}
      onClose={onClose}
      title={`${file.name} — Image Preview & QC Annotation`}
      subtitle={`${file.department} · Uploaded by ${file.uploadedBy} (${file.uploadedDate}) · Related: ${file.relatedRecord}`}
      maxWidth="max-w-4xl"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Image Canvas */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { key: 'rectangle', label: 'Rectangle', icon: Square },
                  { key: 'circle', label: 'Circle', icon: Circle },
                  { key: 'arrow', label: 'Arrow', icon: ArrowUpRight },
                  { key: 'marker', label: 'Marker', icon: MapPin },
                ] as const
              ).map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.key}
                    type="button"
                    onClick={() => {
                      setShape(tool.key);
                      setPlacingMode(true);
                    }}
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium ${
                      shape === tool.key && placingMode
                        ? 'bg-[#D71920] text-white'
                        : 'bg-white text-[#17212B] border border-[#E3E8ED] hover:bg-[#F6F8FA]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tool.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-medium text-[#667085]">
              {placingMode
                ? 'Click on image to place defect marker'
                : 'Select a tool to mark defect'}
            </span>
          </div>

          <div
            onClick={handleImageClick}
            className={`relative overflow-hidden rounded-lg border border-[#E3E8ED] bg-[#0F172A] ${
              placingMode ? 'cursor-crosshair' : ''
            }`}
          >
            {file.previewUrl ? (
              <img
                src={file.previewUrl}
                alt={file.name}
                className="w-full h-auto block select-none"
              />
            ) : (
              <div className="flex h-64 items-center justify-center text-xs text-white/60">
                Image preview unavailable
              </div>
            )}

            {/* Existing Annotations */}
            {annotations.map((ann) => (
              <div
                key={ann.id}
                style={{
                  left: `${ann.x}%`,
                  top: `${ann.y}%`,
                  width: ann.shape === 'marker' || ann.shape === 'arrow' ? '26px' : `${ann.width || 14}%`,
                  height: ann.shape === 'marker' || ann.shape === 'arrow' ? '26px' : `${ann.height || 14}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 border-2 border-[#D71920] bg-[#D71920]/15 ${
                  ann.shape === 'circle' || ann.shape === 'marker'
                    ? 'rounded-full'
                    : 'rounded'
                }`}
              >
                <span className="absolute -top-5 left-0 whitespace-nowrap rounded bg-[#D71920] px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                  {ann.label}
                </span>
              </div>
            ))}

            {/* Draft Marker */}
            {draftPoint && (
              <div
                style={{ left: `${draftPoint.x}%`, top: `${draftPoint.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded border-2 border-dashed border-[#FACC15] bg-[#FACC15]/20"
              />
            )}
          </div>

          <p className="text-xs text-[#667085]">{file.description}</p>
        </div>

        {/* Annotations Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#667085]">
            Defect Annotations ({annotations.length})
          </h4>

          {draftPoint && (
            <div className="rounded-lg border border-[#D71920]/30 bg-[#D71920]/[0.03] p-3 space-y-2.5">
              <p className="text-xs font-semibold text-[#D71920]">
                New Defect Annotation ({shape})
              </p>
              <input
                type="text"
                value={locationText}
                onChange={(e) => setLocationText(e.target.value)}
                placeholder="Location (e.g. Connector area)"
                className="h-8 w-full rounded border border-[#E3E8ED] bg-white px-2.5 text-xs"
              />
              <select
                value={severity}
                onChange={(e) =>
                  setSeverity(e.target.value as 'High' | 'Medium' | 'Low')
                }
                className="h-8 w-full rounded border border-[#E3E8ED] bg-white px-2 text-xs"
              >
                <option value="High">Severity: High</option>
                <option value="Medium">Severity: Medium</option>
                <option value="Low">Severity: Low</option>
              </select>
              <textarea
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe defect..."
                className="w-full rounded border border-[#E3E8ED] bg-white p-2 text-xs"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDraftPoint(null)}
                  className="rounded border border-[#E3E8ED] bg-white px-2.5 py-1 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAnnotation}
                  className="inline-flex items-center gap-1 rounded bg-[#D71920] px-3 py-1 text-xs font-semibold text-white"
                >
                  <Plus className="h-3 w-3" />
                  Save
                </button>
              </div>
            </div>
          )}

          <div className="space-y-2.5 max-h-72 overflow-y-auto">
            {annotations.length === 0 ? (
              <p className="rounded-lg border border-dashed border-[#E3E8ED] p-4 text-center text-xs text-[#667085]">
                No defect annotations yet. Select a shape tool above and click the image.
              </p>
            ) : (
              annotations.map((ann) => (
                <div
                  key={ann.id}
                  className="rounded-lg border border-[#E3E8ED] bg-white p-3 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#D71920]">
                      {ann.label}
                    </span>
                    <span className="rounded bg-[#DC2626]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#DC2626]">
                      {ann.severity}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#172B3A]">
                    Location: {ann.location}
                  </p>
                  <p className="text-xs text-[#667085]">{ann.comment}</p>
                  <p className="text-[10px] text-[#98A2B3]">
                    {ann.author} · {ann.createdAt}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
