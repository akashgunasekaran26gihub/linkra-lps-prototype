import { AppNotification } from '../types/lps';

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'QC Required',
    message: 'JC-1025 is waiting for inspection.',
    type: 'qc',
    timestamp: '4 mins ago',
    read: false,
    linkTo: '/quality/inspection/qc-501',
  },
  {
    id: 'notif-2',
    title: 'Material Shortage',
    message: 'Copper material is below required quantity.',
    type: 'material',
    timestamp: '12 mins ago',
    read: false,
    linkTo: '/materials',
  },
  {
    id: 'notif-3',
    title: 'Job Delayed',
    message: 'JC-1026 is 2 hours behind schedule.',
    type: 'delay',
    timestamp: '25 mins ago',
    read: false,
    linkTo: '/production/job-cards/jc-1026',
  },
  {
    id: 'notif-4',
    title: 'Approval Required',
    message: 'JC-1031 requires production approval.',
    type: 'approval',
    timestamp: '42 mins ago',
    read: true,
    linkTo: '/production/job-cards/jc-1031',
  },
];
