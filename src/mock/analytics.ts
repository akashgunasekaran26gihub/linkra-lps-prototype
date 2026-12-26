import { WorkCenterStatus } from '../types/lps';

export const WORK_CENTER_STATUSES: WorkCenterStatus[] = [
  {
    name: 'Extrusion',
    utilization: 82,
    status: 'Running',
    activeMachine: 'EXT-LINE-02',
    currentJob: 'JC-1029',
    operator: 'Ravi Krishnan',
  },
  {
    name: 'Drawing',
    utilization: 91,
    status: 'Running',
    activeMachine: 'DRW-MULTI-01',
    currentJob: 'JC-1024',
    operator: 'Ravi Krishnan',
  },
  {
    name: 'Cutting',
    utilization: 42,
    status: 'Idle',
    activeMachine: 'CUT-AUTO-03',
    currentJob: 'JC-1026',
    operator: 'Arun Prakash',
  },
  {
    name: 'Testing',
    utilization: 100,
    status: 'Completed',
    activeMachine: 'TST-SPARK-01',
    currentJob: 'JC-1025',
    operator: 'Kumaravel S',
  },
];

export const PRODUCTION_TREND_DATA = [
  { day: 'Mon', planned: 2400, actual: 2280, rejected: 65 },
  { day: 'Tue', planned: 2500, actual: 2410, rejected: 50 },
  { day: 'Wed', planned: 2600, actual: 2540, rejected: 48 },
  { day: 'Thu', planned: 2400, actual: 2190, rejected: 92 },
  { day: 'Fri', planned: 2700, actual: 2610, rejected: 45 },
  { day: 'Sat', planned: 2200, actual: 2150, rejected: 38 },
  { day: 'Today', planned: 1000, actual: 720, rejected: 80 },
];

export const WORK_CENTER_EFFICIENCY = [
  { name: 'Drawing', oee: 91, target: 85, downtimeMins: 18 },
  { name: 'Extrusion', oee: 84, target: 85, downtimeMins: 32 },
  { name: 'Cutting', oee: 76, target: 80, downtimeMins: 48 },
  { name: 'Testing', oee: 94, target: 90, downtimeMins: 10 },
  { name: 'Packaging', oee: 88, target: 85, downtimeMins: 15 },
];

export const QUALITY_METRICS_TREND = [
  { week: 'W1', passRate: 95.8, rejectionRate: 2.4, reworkRate: 1.8 },
  { week: 'W2', passRate: 96.2, rejectionRate: 2.1, reworkRate: 1.7 },
  { week: 'W3', passRate: 94.9, rejectionRate: 2.9, reworkRate: 2.2 },
  { week: 'W4', passRate: 97.1, rejectionRate: 1.6, reworkRate: 1.3 },
];
