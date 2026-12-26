export type RoleKey =
  | 'Super Admin'
  | 'Production Manager'
  | 'Supervisor'
  | 'Operator'
  | 'Quality Manager'
  | 'Store / Materials'
  | 'Sales'
  | 'Viewer';

export type JobCardStatus =
  | 'Draft'
  | 'Approved'
  | 'Scheduled'
  | 'Assigned'
  | 'In Progress'
  | 'QC Pending'
  | 'Rework'
  | 'Completed'
  | 'Delayed'
  | 'Paused'
  | 'Closed';

export type JobCardLifecycleStage =
  | 'Draft'
  | 'Approved'
  | 'Scheduled'
  | 'Assigned'
  | 'In Progress'
  | 'Completed'
  | 'QC'
  | 'Closed';

export type PriorityLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type WorkCenterName =
  | 'Extrusion'
  | 'Drawing'
  | 'Cutting'
  | 'Testing'
  | 'Packaging';

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  department: string;
  status: 'Active' | 'Inactive';
  lastActive: string;
  avatarInitials: string;
  shift?: string;
}

export interface RoleDefinition {
  key: RoleKey;
  description: string;
  scope: 'All' | 'Plant' | 'Department' | 'Team' | 'Assigned' | 'Own';
  userCount: number;
  primaryFocus: string;
}

export interface PermissionRow {
  resource: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  approve: boolean;
  execute: boolean;
  scope: 'All' | 'Plant' | 'Department' | 'Team' | 'Assigned' | 'Own';
}

export interface Customer {
  id: string;
  name: string;
  code: string;
  city: string;
  tier: 'OEM Tier 1' | 'OEM Tier 2' | 'Industrial';
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  specification: string;
  customer: string;
  standardQty: number;
  unit: string;
  activeJobCards: number;
  productionStatus: 'Active' | 'Pending Approval' | 'In Review' | 'Discontinued';
  conductorSize: string;
  insulationType: string;
  voltageRating: string;
  standardDiameter: string;
}

export interface ProductionOrder {
  id: string;
  orderNumber: string;
  customer: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  jobCardIds: string[];
  status: 'Planned' | 'In Progress' | 'QC Pending' | 'Completed' | 'Delayed';
  dueDate: string;
  priority: PriorityLevel;
}

export interface JobOperation {
  id: string;
  seq: number;
  name: WorkCenterName;
  machine: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Delayed';
  plannedMinutes: number;
  actualMinutes?: number;
  operator: string;
}

export interface JobMaterialAllocation {
  materialId: string;
  materialName: string;
  code: string;
  unit: string;
  required: number;
  issued: number;
  consumed: number;
  remaining: number;
}

export interface JobAttachment {
  id: string;
  name: string;
  type: 'PDF' | 'Image' | 'Spec Sheet';
  size: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface JobCard {
  id: string;
  number: string;
  productionOrder: string;
  customer: string;
  productId: string;
  productName: string;
  operation: WorkCenterName;
  workCenter: WorkCenterName;
  machine: string;
  plannedQty: number;
  producedQty: number;
  rejectedQty: number;
  unit: string;
  progress: number;
  efficiency: number;
  status: JobCardStatus;
  lifecycleStage: JobCardLifecycleStage;
  priority: PriorityLevel;
  supervisor: string;
  operator: string;
  shift: 'Shift A (06:00-14:00)' | 'Shift B (14:00-22:00)' | 'Shift C (22:00-06:00)';
  targetDate: string;
  startTimeHour: number; // 8 to 18 for Gantt
  durationHours: number;
  operations: JobOperation[];
  materials: JobMaterialAllocation[];
  inspectionId?: string;
  attachments: JobAttachment[];
  notes?: string;
}

export interface RawMaterial {
  id: string;
  code: string;
  name: string;
  category: 'Conductor' | 'Polymer' | 'Additive' | 'Packaging';
  unit: string;
  currentStock: number;
  minStock: number;
  reservedStock: number;
  status: 'Optimal' | 'Low Stock' | 'Critical';
  supplier: string;
  lastUpdated: string;
}

export interface MaterialRequest {
  id: string;
  requestNumber: string;
  jobCardNumber: string;
  materialName: string;
  quantity: number;
  unit: string;
  requestedBy: string;
  requestedAt: string;
  status: 'Pending' | 'Approved' | 'Issued' | 'Rejected';
}

export interface MaterialConsumptionLog {
  id: string;
  jobCardNumber: string;
  materialName: string;
  issued: number;
  consumed: number;
  scrap: number;
  unit: string;
  recordedAt: string;
  operator: string;
}

export interface InspectionParameter {
  id: string;
  parameter: string;
  standard: string;
  actual: string;
  result: 'Pass' | 'Fail';
}

export interface QCInspection {
  id: string;
  inspectionNumber: string;
  jobCardId: string;
  jobCardNumber: string;
  productName: string;
  quantity: number;
  unit: string;
  inspectionType: 'In-Process' | 'Final Release' | 'Rework Verification';
  status: 'Pending' | 'Passed' | 'Failed' | 'Rework';
  assignedQC: string;
  createdAt: string;
  parameters: InspectionParameter[];
  remarks?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'qc' | 'material' | 'delay' | 'approval';
  timestamp: string;
  read: boolean;
  linkTo: string;
}

export interface ActivityEntry {
  id: string;
  user: string;
  role: RoleKey;
  action: string;
  summary: string;
  entity: 'Job Card' | 'Quality Inspection' | 'Material Request' | 'Production Order' | 'Product' | 'System';
  entityId: string;
  timestamp: string;
  previousValue?: string;
  newValue?: string;
}

export interface WorkCenterStatus {
  name: WorkCenterName;
  utilization: number;
  status: 'Running' | 'Idle' | 'Completed' | 'Maintenance';
  activeMachine: string;
  currentJob?: string;
  operator?: string;
}
