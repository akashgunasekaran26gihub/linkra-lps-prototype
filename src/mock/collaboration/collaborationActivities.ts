import { CollabActivity } from '../../types/collaboration';

export const COLLAB_ACTIVITIES: CollabActivity[] = [
  {
    id: 'ca-1',
    fromDepartment: 'Production',
    toDepartment: 'Store',
    summary: 'Material Request MR-108 (120 KG Copper Rod)',
    relatedRecord: 'JC-1026',
    timestamp: '10:32 AM',
  },
  {
    id: 'ca-2',
    fromDepartment: 'Production',
    toDepartment: 'Quality',
    summary: 'QC Inspection Requested — JC-1026',
    relatedRecord: 'JC-1026',
    timestamp: '11:10 AM',
  },
  {
    id: 'ca-3',
    fromDepartment: 'Quality',
    toDepartment: 'Production',
    summary: 'Rework Required — JC-1027 (Defect-01.jpg annotated)',
    relatedRecord: 'JC-1027',
    timestamp: '09:15 AM',
  },
  {
    id: 'ca-4',
    fromDepartment: 'Engineering',
    toDepartment: 'Production',
    summary: 'Uploaded Drawing_v3.pdf (v3 Approved)',
    relatedRecord: 'JC-1026',
    timestamp: '08:30 AM',
  },
];
