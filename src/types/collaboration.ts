import { PriorityLevel } from './lps';

export type DepartmentName =
  | 'Production'
  | 'Quality'
  | 'Store'
  | 'Maintenance'
  | 'Engineering'
  | 'Management';

export type ConversationType = 'Department' | 'Record' | 'Direct' | 'Group';

export interface Conversation {
  id: string;
  title: string;
  type: ConversationType;
  department: DepartmentName;
  relatedRecordType?: 'Job Card' | 'Production Order' | 'Material Request' | 'QC Inspection' | 'Product';
  relatedRecordId?: string;
  relatedRecordLink?: string;
  participants: string[];
  unreadCount: number;
  priority: PriorityLevel;
  lastMessage: string;
  lastTimestamp: string;
}

export interface ChatAttachment {
  id: string;
  name: string;
  kind: 'file' | 'image';
  size: string;
  url?: string;
  fileId?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  relatedRecordId?: string;
  senderName: string;
  senderRole: string;
  department: DepartmentName;
  body: string;
  mentions?: string[];
  attachments?: ChatAttachment[];
  timestamp: string;
}

export type DepartmentRequestType =
  | 'Material Request'
  | 'QC Request'
  | 'Rework Request'
  | 'Maintenance Request'
  | 'Production Support'
  | 'Document Request'
  | 'Approval Request'
  | 'Other';

export type DepartmentRequestStatus =
  | 'Draft'
  | 'Submitted'
  | 'Acknowledged'
  | 'In Progress'
  | 'Waiting'
  | 'Completed'
  | 'Rejected'
  | 'Cancelled';

export interface DepartmentRequest {
  id: string;
  requestNumber: string;
  requestType: DepartmentRequestType;
  requestedBy: string;
  fromDepartment: DepartmentName;
  toDepartment: DepartmentName;
  relatedRecord: string;
  relatedLink?: string;
  priority: PriorityLevel;
  description: string;
  attachments: string[];
  requestedDate: string;
  dueDate: string;
  status: DepartmentRequestStatus;
  assignedTo: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = 'Open' | 'In Progress' | 'Blocked' | 'Completed' | 'Cancelled';

export interface TaskChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface WorkflowTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  department: DepartmentName;
  priority: PriorityLevel;
  dueDate: string;
  status: TaskStatus;
  relatedRecord?: string;
  relatedLink?: string;
  attachments: string[];
  checklist: TaskChecklistItem[];
  createdBy: string;
  createdAt: string;
}

export type HandoffStatus =
  | 'Pending'
  | 'Accepted'
  | 'In Progress'
  | 'Completed'
  | 'Rejected'
  | 'Returned';

export interface HandoffRecord {
  id: string;
  handoffNumber: string;
  relatedRecord: string;
  relatedLink?: string;
  fromDepartment: DepartmentName;
  fromUser: string;
  toDepartment: DepartmentName;
  toUser: string;
  currentOwner: string;
  previousOwner: string;
  nextAction: string;
  reason: string;
  instructions: string;
  attachments: string[];
  priority: PriorityLevel;
  createdAt: string;
  acceptedAt?: string;
  completedAt?: string;
  status: HandoffStatus;
}

export type FileCategory =
  | 'Production Drawings'
  | 'Product Specifications'
  | 'Quality Reports'
  | 'Inspection Images'
  | 'Material Documents'
  | 'Work Instructions'
  | 'Customer Documents'
  | 'Certificates'
  | 'Other';

export type FileVisibility = 'Private' | 'Department' | 'Related Teams' | 'Organization';

export interface FileVersion {
  version: string;
  uploadedBy: string;
  uploadedAt: string;
  status: 'Current' | 'Archived';
  notes: string;
}

export interface ImageAnnotation {
  id: string;
  shape: 'rectangle' | 'circle' | 'arrow' | 'marker';
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width?: number;
  height?: number;
  label: string;
  location: string;
  severity: 'High' | 'Medium' | 'Low';
  comment: string;
  author: string;
  createdAt: string;
}

export interface SharedFileRecord {
  id: string;
  name: string;
  fileType: 'PDF' | 'JPG' | 'PNG' | 'WEBP' | 'XLSX' | 'DOCX';
  isImage: boolean;
  previewUrl?: string;
  category: FileCategory;
  size: string;
  uploadedBy: string;
  department: DepartmentName;
  uploadedDate: string;
  relatedRecord: string;
  relatedLink?: string;
  version: string;
  description: string;
  visibility: FileVisibility;
  archived: boolean;
  versions: FileVersion[];
  annotations?: ImageAnnotation[];
}

export type NotificationCategory =
  | 'All'
  | 'Mentions'
  | 'Requests'
  | 'Tasks'
  | 'Production'
  | 'Materials'
  | 'Quality'
  | 'Handoffs'
  | 'Files';

export type NotificationChannel = 'In-App' | 'Email' | 'Telegram';

export interface NotificationChannelConfig {
  emailEnabled: boolean;
  emailRecipients: string;
  telegramEnabled: boolean;
  telegramTarget: string;
  triggers: {
    delays: boolean;
    qcFailures: boolean;
    materialShortages: boolean;
    requests: boolean;
    handoffs: boolean;
    mentions: boolean;
  };
}

export interface CollabNotification {
  id: string;
  category: Exclude<NotificationCategory, 'All'>;
  department: DepartmentName;
  title: string;
  message: string;
  relatedRecord?: string;
  timestamp: string;
  read: boolean;
  linkTo: string;
  channels?: NotificationChannel[];
  deliverySummary?: string;
}

export interface CollabActivity {
  id: string;
  fromDepartment: DepartmentName;
  toDepartment?: DepartmentName;
  summary: string;
  relatedRecord: string;
  timestamp: string;
}
