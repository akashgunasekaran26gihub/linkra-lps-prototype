import { SharedFileRecord } from '../../types/collaboration';

// Offline-safe SVG visual for cable defect inspection image
export const DEFECT_IMAGE_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460" viewBox="0 0 800 460">
  <rect width="800" height="460" fill="#1E293B"/>
  <rect x="24" y="24" width="752" height="412" rx="12" fill="#0F172A" stroke="#334155" stroke-width="2"/>
  <!-- Grid background -->
  <path d="M24 120 H776 M24 230 H776 M24 340 H776 M200 24 V436 M400 24 V436 M600 24 V436" stroke="#1E293B" stroke-width="1"/>
  <!-- Cable insulation body -->
  <rect x="70" y="175" width="660" height="110" rx="18" fill="#B91C1C"/>
  <rect x="70" y="188" width="660" height="22" rx="6" fill="#EF4444" opacity="0.45"/>
  <!-- Exposed copper strands on left -->
  <rect x="35" y="195" width="42" height="70" rx="4" fill="#D97706"/>
  <line x1="35" y1="210" x2="72" y2="210" stroke="#FCD34D" stroke-width="3"/>
  <line x1="35" y1="230" x2="72" y2="230" stroke="#FCD34D" stroke-width="3"/>
  <line x1="35" y1="250" x2="72" y2="250" stroke="#FCD34D" stroke-width="3"/>
  <!-- Connector housing on right -->
  <rect x="650" y="160" width="95" height="140" rx="10" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
  <!-- Visible insulation surface defect near connector -->
  <ellipse cx="555" cy="215" rx="34" ry="18" fill="#450A0A" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="4 3"/>
  <path d="M535 212 Q555 225 576 208" stroke="#FDE047" stroke-width="2.5" fill="none"/>
  <text x="48" y="64" fill="#94A3B8" font-family="monospace" font-size="14">QC CAM-02 · DRUM #4 · MAGNIFICATION 4.5x</text>
  <text x="48" y="408" fill="#64748B" font-family="monospace" font-size="12">SAMPLE: AVS 6.0 mm² / CONNECTOR AREA · TIMESTAMP: 2026-12-26 10:10:44</text>
</svg>`);

export const SETUP_IMAGE_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="460" viewBox="0 0 800 460">
  <rect width="800" height="460" fill="#F1F5F9"/>
  <rect x="40" y="40" width="720" height="380" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="90" y="130" width="220" height="180" rx="10" fill="#172B3A"/>
  <circle cx="200" cy="220" r="55" fill="#167C80" stroke="#E2E8F0" stroke-width="6"/>
  <circle cx="200" cy="220" r="18" fill="#F8FAFC"/>
  <rect x="310" y="205" width="380" height="28" rx="6" fill="#D71920"/>
  <rect x="520" y="150" width="140" height="140" rx="8" fill="#334155"/>
  <text x="90" y="92" fill="#17212B" font-family="sans-serif" font-size="18" font-weight="bold">EXT-LINE-02 Extrusion Die Setup</text>
  <text x="90" y="365" fill="#64748B" font-family="monospace" font-size="13">LINE CLEARANCE VERIFIED · DIE 2.50 MM</text>
</svg>`);

export const SHARED_FILES: SharedFileRecord[] = [
  {
    id: 'file-1',
    name: 'Drawing_v3.pdf',
    fileType: 'PDF',
    isImage: false,
    category: 'Production Drawings',
    size: '1.8 MB',
    uploadedBy: 'Vikram Desai',
    department: 'Engineering',
    uploadedDate: '26 Dec 2026',
    relatedRecord: 'JC-1026',
    relatedLink: '/production/job-cards/jc-1026',
    version: 'v3',
    description: 'Updated outer diameter & spark test tolerances for AVS 6.0 mm².',
    visibility: 'Related Teams',
    archived: false,
    versions: [
      { version: 'v3', uploadedBy: 'Vikram Desai (Engineering)', uploadedAt: '26 Dec 2026, 08:30 AM', status: 'Current', notes: 'Approved tolerance update (±0.05 mm)' },
      { version: 'v2', uploadedBy: 'Vikram Desai (Engineering)', uploadedAt: '19 Dec 2026, 02:15 PM', status: 'Archived', notes: 'Added connector strip length callout' },
      { version: 'v1', uploadedBy: 'Vikram Desai (Engineering)', uploadedAt: '05 Dec 2026, 11:00 AM', status: 'Archived', notes: 'Initial OEM release' },
    ],
  },
  {
    id: 'file-2',
    name: 'Defect-01.jpg',
    fileType: 'JPG',
    isImage: true,
    previewUrl: DEFECT_IMAGE_SVG,
    category: 'Inspection Images',
    size: '940 KB',
    uploadedBy: 'Kumaravel S',
    department: 'Quality',
    uploadedDate: '26 Dec 2026',
    relatedRecord: 'JC-1026 / QC-221',
    relatedLink: '/quality/inspection/qc-502',
    version: 'v1',
    description: 'Insulation surface defect detected near connector area on Drum #4.',
    visibility: 'Related Teams',
    archived: false,
    versions: [
      { version: 'v1', uploadedBy: 'Kumaravel S (Quality)', uploadedAt: '26 Dec 2026, 10:12 AM', status: 'Current', notes: 'Captured at QC Bay 2' },
    ],
    annotations: [
      {
        id: 'ann-1',
        shape: 'rectangle',
        x: 63,
        y: 41,
        width: 14,
        height: 14,
        label: 'Defect #1',
        location: 'Connector area',
        severity: 'High',
        comment: 'Insulation damage detected. Strip and re-extrude 60 KG.',
        author: 'Kumaravel S',
        createdAt: '10:14 AM',
      },
    ],
  },
  {
    id: 'file-3',
    name: 'Batch_RM2408_IssueSlip.pdf',
    fileType: 'PDF',
    isImage: false,
    category: 'Material Documents',
    size: '310 KB',
    uploadedBy: 'Suresh Babu',
    department: 'Store',
    uploadedDate: '26 Dec 2026',
    relatedRecord: 'MR-108',
    relatedLink: '/materials?tab=requests',
    version: 'v1',
    description: 'Partial material issue slip (80 KG Copper Rod) for JC-1026.',
    visibility: 'Organization',
    archived: false,
    versions: [
      { version: 'v1', uploadedBy: 'Suresh Babu (Store)', uploadedAt: '26 Dec 2026, 10:41 AM', status: 'Current', notes: '80 KG issued from Batch RM-2408' },
    ],
  },
  {
    id: 'file-4',
    name: 'Spark_Test_Log_JC1025.pdf',
    fileType: 'PDF',
    isImage: false,
    category: 'Quality Reports',
    size: '680 KB',
    uploadedBy: 'Kumaravel S',
    department: 'Quality',
    uploadedDate: '26 Dec 2026',
    relatedRecord: 'JC-1025',
    relatedLink: '/production/job-cards/jc-1025',
    version: 'v1',
    description: '6 kV spark test & conductor resistance certificate for AVS 4.0 mm².',
    visibility: 'Related Teams',
    archived: false,
    versions: [
      { version: 'v1', uploadedBy: 'Kumaravel S (Quality)', uploadedAt: '26 Dec 2026, 10:25 AM', status: 'Current', notes: '0 pinholes detected' },
    ],
  },
  {
    id: 'file-5',
    name: 'EXT_LINE_02_Setup.png',
    fileType: 'PNG',
    isImage: true,
    previewUrl: SETUP_IMAGE_SVG,
    category: 'Work Instructions',
    size: '1.1 MB',
    uploadedBy: 'Priya Nair',
    department: 'Production',
    uploadedDate: '26 Dec 2026',
    relatedRecord: 'JC-1024',
    relatedLink: '/production/job-cards/jc-1024',
    version: 'v1',
    description: 'Extrusion die alignment & line clearance photo before Shift A start.',
    visibility: 'Department',
    archived: false,
    versions: [
      { version: 'v1', uploadedBy: 'Priya Nair (Production)', uploadedAt: '26 Dec 2026, 08:10 AM', status: 'Current', notes: 'Verified 2.50 mm die' },
    ],
    annotations: [],
  },
];
