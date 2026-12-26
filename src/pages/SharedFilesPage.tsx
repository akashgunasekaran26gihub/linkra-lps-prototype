import React, { useMemo, useState } from 'react';
import {
  Archive,
  Download,
  Eye,
  FileText,
  History,
  Image as ImageIcon,
  Upload,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { DEFECT_IMAGE_SVG } from '../mock/collaboration/files';
import { PageHeader } from '../components/ui/PageHeader';
import { FilterBar } from '../components/ui/FilterBar';
import { Modal } from '../components/ui/Modal';
import { ImageAnnotatorModal } from '../components/collaboration/ImageAnnotatorModal';
import {
  FileCategory,
  FileVisibility,
  SharedFileRecord,
} from '../types/collaboration';

const CATEGORIES: FileCategory[] = [
  'Production Drawings',
  'Product Specifications',
  'Quality Reports',
  'Inspection Images',
  'Material Documents',
  'Work Instructions',
  'Customer Documents',
  'Certificates',
  'Other',
];

export const SharedFilesPage: React.FC = () => {
  const {
    sharedFiles,
    uploadMockFile,
    createFileVersion,
    archiveFile,
    currentUser,
    currentRole,
    showToast,
  } = useAppState();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showArchived, setShowArchived] = useState(false);

  const [previewImageFile, setPreviewImageFile] =
    useState<SharedFileRecord | null>(null);
  const [versionFile, setVersionFile] = useState<SharedFileRecord | null>(null);
  const [versionNotes, setVersionNotes] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);

  const [upName, setUpName] = useState('Defect-02.jpg');
  const [upCategory, setUpCategory] = useState<FileCategory>('Inspection Images');
  const [upRecord, setUpRecord] = useState('JC-1026');
  const [upVisibility, setUpVisibility] =
    useState<FileVisibility>('Related Teams');
  const [upDesc, setUpDesc] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sharedFiles.filter((f) => {
      if (!showArchived && f.archived) return false;
      if (categoryFilter !== 'All' && f.category !== categoryFilter) return false;
      if (
        q &&
        !f.name.toLowerCase().includes(q) &&
        !f.relatedRecord.toLowerCase().includes(q) &&
        !f.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [sharedFiles, search, categoryFilter, showArchived]);

  const handleUpload = () => {
    const isImg = /\.(jpg|jpeg|png|webp)$/i.test(upName);
    uploadMockFile({
      name: upName.trim() || 'Document.pdf',
      fileType: isImg ? 'JPG' : 'PDF',
      isImage: isImg,
      previewUrl: isImg ? DEFECT_IMAGE_SVG : undefined,
      category: upCategory,
      size: isImg ? '1.2 MB' : '540 KB',
      uploadedBy: currentUser.name,
      department: currentRole === 'Quality Manager' ? 'Quality' : 'Production',
      relatedRecord: upRecord,
      version: 'v1',
      description: upDesc || 'Uploaded for cross-department review.',
      visibility: upVisibility,
    });
    setUploadOpen(false);
    setUpDesc('');
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Shared Files & Documents"
        subtitle="Version-controlled manufacturing drawings, QC reports, and annotated defect images"
        breadcrumbs={[
          { label: 'Collaboration & Workflow', to: '/communication' },
          { label: 'Shared Files' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Upload className="h-4 w-4" />
            Upload File / Image
          </button>
        }
      />

      <FilterBar
        search={{
          value: search,
          onChange: setSearch,
          placeholder: 'Search file name, JC-1026, description...',
        }}
        filters={[
          {
            key: 'category',
            label: 'Category',
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: CATEGORIES.map((c) => ({ label: c, value: c })),
          },
        ]}
        onReset={() => {
          setSearch('');
          setCategoryFilter('All');
        }}
        rightSlot={
          <label className="inline-flex items-center gap-2 text-xs font-medium text-[#667085] cursor-pointer">
            <input
              type="checkbox"
              checked={showArchived}
              onChange={(e) => setShowArchived(e.target.checked)}
              className="rounded border-[#CBD5E1]"
            />
            Show Archived
          </label>
        }
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((f) => (
          <div
            key={f.id}
            className={`rounded-xl border border-[#E3E8ED] bg-white p-5 flex flex-col justify-between ${
              f.archived ? 'opacity-65' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F6F8FA] border border-[#E3E8ED]">
                    {f.isImage ? (
                      <ImageIcon className="h-4.5 w-4.5 text-[#167C80]" />
                    ) : (
                      <FileText className="h-4.5 w-4.5 text-[#172B3A]" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#17212B]">
                      {f.name}
                    </p>
                    <p className="text-[11px] text-[#667085]">
                      {f.fileType} · {f.size} ·{' '}
                      <span className="font-mono font-semibold text-[#167C80]">
                        {f.version}
                      </span>
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded bg-[#F6F8FA] px-2 py-0.5 text-[10px] font-semibold text-[#667085] border border-[#E3E8ED]">
                  {f.visibility}
                </span>
              </div>

              {f.isImage && f.previewUrl && (
                <div
                  onClick={() => setPreviewImageFile(f)}
                  className="mt-3 relative cursor-pointer overflow-hidden rounded-lg border border-[#E3E8ED] bg-[#0F172A] h-32 group"
                >
                  <img
                    src={f.previewUrl}
                    alt={f.name}
                    className="h-full w-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  {f.annotations && f.annotations.length > 0 && (
                    <span className="absolute top-2 right-2 rounded bg-[#D71920] px-2 py-0.5 text-[10px] font-bold text-white">
                      {f.annotations.length} Defect Annotation
                      {f.annotations.length === 1 ? '' : 's'}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-3 text-xs text-[#667085]">{f.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] text-[#667085]">
                <span className="rounded bg-[#F6F8FA] px-2 py-0.5 border border-[#E3E8ED]">
                  {f.category}
                </span>
                <span className="rounded bg-[#F6F8FA] px-2 py-0.5 font-mono text-[#172B3A] border border-[#E3E8ED]">
                  {f.relatedRecord}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8ED] pt-3 text-xs">
              <span className="text-[11px] text-[#667085]">
                {f.uploadedBy} ({f.department})
              </span>
              <div className="flex items-center gap-1.5">
                {f.isImage && (
                  <button
                    type="button"
                    onClick={() => setPreviewImageFile(f)}
                    className="inline-flex items-center gap-1 rounded border border-[#E3E8ED] px-2 py-1 text-[11px] font-semibold text-[#167C80] hover:bg-[#F6F8FA]"
                  >
                    <Eye className="h-3 w-3" />
                    Preview / Annotate
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setVersionFile(f)}
                  className="inline-flex items-center gap-1 rounded border border-[#E3E8ED] px-2 py-1 text-[11px] font-medium hover:bg-[#F6F8FA]"
                >
                  <History className="h-3 w-3" />
                  Versions ({f.versions.length})
                </button>
                <button
                  type="button"
                  onClick={() => showToast(`Downloaded ${f.name} (${f.version})`)}
                  title="Download"
                  className="rounded border border-[#E3E8ED] p-1 text-[#667085] hover:bg-[#F6F8FA]"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => archiveFile(f.id)}
                  title={f.archived ? 'Unarchive' : 'Archive'}
                  className="rounded border border-[#E3E8ED] p-1 text-[#667085] hover:bg-[#F6F8FA]"
                >
                  <Archive className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Image Preview & Quality Annotator */}
      <ImageAnnotatorModal
        file={
          previewImageFile
            ? sharedFiles.find((sf) => sf.id === previewImageFile.id) ||
              previewImageFile
            : null
        }
        onClose={() => setPreviewImageFile(null)}
      />

      {/* Version History Modal */}
      <Modal
        open={Boolean(versionFile)}
        onClose={() => setVersionFile(null)}
        title={versionFile ? `${versionFile.name} — Version History` : ''}
        subtitle={
          versionFile
            ? `Current Version: ${versionFile.version} · Protected manufacturing document`
            : ''
        }
      >
        {versionFile && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {(
                sharedFiles.find((sf) => sf.id === versionFile.id)?.versions ||
                versionFile.versions
              ).map((v) => (
                <div
                  key={v.version}
                  className="flex items-start justify-between rounded-lg border border-[#E3E8ED] p-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#172B3A]">
                        {v.version}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          v.status === 'Current'
                            ? 'bg-[#16A34A]/10 text-[#16A34A]'
                            : 'bg-[#F6F8FA] text-[#667085]'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#17212B]">{v.notes}</p>
                    <p className="mt-0.5 text-[#667085]">
                      {v.uploadedBy} · {v.uploadedAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E3E8ED] pt-3 space-y-2">
              <label className="block text-xs font-semibold text-[#172B3A]">
                Upload New Version (archives current version)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={versionNotes}
                  onChange={(e) => setVersionNotes(e.target.value)}
                  placeholder="Version change notes..."
                  className="h-9 flex-1 rounded-md border border-[#E3E8ED] px-3 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    createFileVersion(versionFile.id, versionNotes);
                    setVersionNotes('');
                  }}
                  className="rounded-md bg-[#172B3A] px-3.5 text-xs font-semibold text-white"
                >
                  Add Version
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Simulated Upload Modal */}
      <Modal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Manufacturing File / Image"
        subtitle="Simulated prototype upload — creates a versioned record"
        footer={
          <>
            <button
              type="button"
              onClick={() => setUploadOpen(false)}
              className="rounded-md border border-[#E3E8ED] px-3.5 py-1.5 text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpload}
              className="rounded-md bg-[#D71920] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Upload
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                File Name (.pdf, .jpg, .png)
              </label>
              <input
                type="text"
                value={upName}
                onChange={(e) => setUpName(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Related Record
              </label>
              <input
                type="text"
                value={upRecord}
                onChange={(e) => setUpRecord(e.target.value)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-3 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Category
              </label>
              <select
                value={upCategory}
                onChange={(e) => setUpCategory(e.target.value as FileCategory)}
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#667085] mb-1">
                Visibility
              </label>
              <select
                value={upVisibility}
                onChange={(e) =>
                  setUpVisibility(e.target.value as FileVisibility)
                }
                className="h-9 w-full rounded-md border border-[#E3E8ED] px-2.5 text-sm"
              >
                {['Private', 'Department', 'Related Teams', 'Organization'].map(
                  (v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#667085] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={upDesc}
              onChange={(e) => setUpDesc(e.target.value)}
              className="w-full rounded-md border border-[#E3E8ED] p-3 text-sm"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
