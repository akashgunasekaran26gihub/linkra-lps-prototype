import React, { createContext, useContext, useState } from 'react';
import {
  ActivityEntry,
  AppNotification,
  JobCard,
  JobCardLifecycleStage,
  JobCardStatus,
  MaterialRequest,
  Product,
  ProductionOrder,
  QCInspection,
  RoleKey,
  User,
} from '../types/lps';
import {
  ChatAttachment,
  ChatMessage,
  CollabActivity,
  CollabNotification,
  Conversation,
  DepartmentName,
  DepartmentRequest,
  DepartmentRequestStatus,
  HandoffRecord,
  HandoffStatus,
  ImageAnnotation,
  NotificationChannel,
  NotificationChannelConfig,
  SharedFileRecord,
  TaskStatus,
  WorkflowTask,
} from '../types/collaboration';
import { JOB_CARDS } from '../mock/jobCards';
import { PRODUCTS } from '../mock/products';
import { PRODUCTION_ORDERS } from '../mock/productionOrders';
import { QC_INSPECTIONS } from '../mock/inspections';
import { NOTIFICATIONS } from '../mock/notifications';
import { ACTIVITIES } from '../mock/activities';
import { MATERIAL_REQUESTS, RAW_MATERIALS } from '../mock/materials';
import { USERS } from '../mock/users';
import { CONVERSATIONS } from '../mock/collaboration/conversations';
import { CHAT_MESSAGES } from '../mock/collaboration/messages';
import { DEPARTMENT_REQUESTS } from '../mock/collaboration/requests';
import { WORKFLOW_TASKS } from '../mock/collaboration/tasks';
import { HANDOFFS } from '../mock/collaboration/handoffs';
import { SHARED_FILES } from '../mock/collaboration/files';
import { COLLAB_NOTIFICATIONS } from '../mock/collaboration/notifications';
import { COLLAB_ACTIVITIES } from '../mock/collaboration/collaborationActivities';

interface AppStateContextValue {
  currentRole: RoleKey;
  setCurrentRole: (role: RoleKey) => void;
  currentUser: User;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  jobCards: JobCard[];
  addJobCard: (jc: JobCard) => void;
  updateJobCardStatus: (
    id: string,
    status: JobCardStatus,
    lifecycleStage?: JobCardLifecycleStage,
    note?: string
  ) => void;
  products: Product[];
  addProduct: (product: Product) => void;
  productionOrders: ProductionOrder[];
  addProductionOrder: (order: ProductionOrder) => void;
  inspections: QCInspection[];
  updateInspectionStatus: (
    id: string,
    status: 'Passed' | 'Failed' | 'Rework',
    remarks?: string
  ) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  activities: ActivityEntry[];
  addActivity: (entry: Omit<ActivityEntry, 'id' | 'timestamp'>) => void;
  materialRequests: MaterialRequest[];
  addMaterialRequest: (req: MaterialRequest) => void;
  updateMaterialRequestStatus: (id: string, status: MaterialRequest['status']) => void;
  rawMaterials: typeof RAW_MATERIALS;
  users: User[];
  globalSearchOpen: boolean;
  setGlobalSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Collaboration & Workflow state
  conversations: Conversation[];
  messages: ChatMessage[];
  sendMessage: (params: {
    conversationId?: string;
    relatedRecordId?: string;
    body: string;
    mentions?: string[];
    attachments?: ChatAttachment[];
  }) => void;
  markConversationRead: (conversationId: string) => void;
  departmentRequests: DepartmentRequest[];
  createDepartmentRequest: (req: Omit<DepartmentRequest, 'id' | 'requestNumber' | 'createdAt' | 'updatedAt' | 'requestedDate'>) => void;
  updateDepartmentRequestStatus: (id: string, status: DepartmentRequestStatus) => void;
  tasks: WorkflowTask[];
  createTask: (task: Omit<WorkflowTask, 'id' | 'createdAt' | 'createdBy'>) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  toggleTaskChecklist: (taskId: string, itemId: string) => void;
  handoffs: HandoffRecord[];
  createHandoff: (handoff: Omit<HandoffRecord, 'id' | 'handoffNumber' | 'createdAt'>) => void;
  updateHandoffStatus: (id: string, status: HandoffStatus) => void;
  sharedFiles: SharedFileRecord[];
  uploadMockFile: (file: Omit<SharedFileRecord, 'id' | 'uploadedDate' | 'versions' | 'archived'>) => SharedFileRecord;
  createFileVersion: (fileId: string, notes: string) => void;
  archiveFile: (fileId: string) => void;
  addImageAnnotation: (fileId: string, annotation: Omit<ImageAnnotation, 'id' | 'createdAt' | 'author'>) => void;
  collabNotifications: CollabNotification[];
  markCollabNotificationRead: (id: string) => void;
  markAllCollabNotificationsRead: () => void;
  collabActivities: CollabActivity[];
  notificationChannels: NotificationChannelConfig;
  updateNotificationChannels: (next: NotificationChannelConfig) => void;
  sendTestChannelAlert: (channel: 'Email' | 'Telegram') => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function roleToDepartment(role: RoleKey): DepartmentName {
  switch (role) {
    case 'Quality Manager':
      return 'Quality';
    case 'Store / Materials':
      return 'Store';
    case 'Super Admin':
      return 'Management';
    default:
      return 'Production';
  }
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<RoleKey>('Production Manager');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [jobCards, setJobCards] = useState<JobCard[]>(JOB_CARDS);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [productionOrders, setProductionOrders] = useState<ProductionOrder[]>(PRODUCTION_ORDERS);
  const [inspections, setInspections] = useState<QCInspection[]>(QC_INSPECTIONS);
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS);
  const [activities, setActivities] = useState<ActivityEntry[]>(ACTIVITIES);
  const [materialRequests, setMaterialRequests] = useState<MaterialRequest[]>(MATERIAL_REQUESTS);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Collaboration state
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [messages, setMessages] = useState<ChatMessage[]>(CHAT_MESSAGES);
  const [departmentRequests, setDepartmentRequests] = useState<DepartmentRequest[]>(DEPARTMENT_REQUESTS);
  const [tasks, setTasks] = useState<WorkflowTask[]>(WORKFLOW_TASKS);
  const [handoffs, setHandoffs] = useState<HandoffRecord[]>(HANDOFFS);
  const [sharedFiles, setSharedFiles] = useState<SharedFileRecord[]>(SHARED_FILES);
  const [collabNotifications, setCollabNotifications] = useState<CollabNotification[]>(COLLAB_NOTIFICATIONS);
  const [collabActivities, setCollabActivities] = useState<CollabActivity[]>(COLLAB_ACTIVITIES);
  const [notificationChannels, setNotificationChannels] = useState<NotificationChannelConfig>({
    emailEnabled: true,
    emailRecipients: 'akash.sharma@linkralps.in, quality@linkralps.in, store@linkralps.in',
    telegramEnabled: true,
    telegramTarget: '@linkra_lps_ops_bot (Main Plant Alerts)',
    triggers: {
      delays: true,
      qcFailures: true,
      materialShortages: true,
      requests: true,
      handoffs: true,
      mentions: true,
    },
  });

  const activeChannels = (): NotificationChannel[] => {
    const ch: NotificationChannel[] = ['In-App'];
    if (notificationChannels.emailEnabled) ch.push('Email');
    if (notificationChannels.telegramEnabled) ch.push('Telegram');
    return ch;
  };

  const buildDeliverySummary = (channels: NotificationChannel[]) => {
    const parts: string[] = [];
    if (channels.includes('Email')) parts.push('Email sent');
    if (channels.includes('Telegram')) parts.push('Telegram delivered');
    return parts.join(' · ') || 'In-App only';
  };

  const currentUser = USERS.find((u) => u.role === currentRole) || USERS[0];
  const currentDept = roleToDepartment(currentRole);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addActivity = (entry: Omit<ActivityEntry, 'id' | 'timestamp'>) => {
    const newEntry: ActivityEntry = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: 'Just now',
    };
    setActivities((prev) => [newEntry, ...prev]);
  };

  const addJobCard = (jc: JobCard) => {
    setJobCards((prev) => [jc, ...prev]);
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: jc.status === 'Draft' ? 'Saved Draft' : 'Submitted for Approval',
      summary: `${currentUser.name.split(' ')[0]} created ${jc.number} (${jc.productName})`,
      entity: 'Job Card',
      entityId: jc.number,
      previousValue: '—',
      newValue: jc.status,
    });
    showToast(`${jc.number} created as ${jc.status}`);
  };

  const updateJobCardStatus = (
    id: string,
    status: JobCardStatus,
    lifecycleStage?: JobCardLifecycleStage,
    note?: string
  ) => {
    let targetNumber = id;
    let prevStatus = '';
    setJobCards((prev) =>
      prev.map((jc) => {
        if (jc.id !== id) return jc;
        targetNumber = jc.number;
        prevStatus = jc.status;
        const nextProgress =
          status === 'Completed' || status === 'QC Pending' || status === 'Closed'
            ? 100
            : jc.progress;
        return {
          ...jc,
          status,
          lifecycleStage: lifecycleStage ?? jc.lifecycleStage,
          progress: nextProgress,
          notes: note ?? jc.notes,
        };
      })
    );
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: `Status Changed to ${status}`,
      summary: `${currentUser.name.split(' ')[0]} updated ${targetNumber} to ${status}`,
      entity: 'Job Card',
      entityId: targetNumber,
      previousValue: prevStatus || 'Previous',
      newValue: status,
    });
    showToast(`${targetNumber} updated to ${status}`);
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: 'Added Product',
      summary: `Added ${product.name} (${product.code})`,
      entity: 'Product',
      entityId: product.code,
      previousValue: '—',
      newValue: product.productionStatus,
    });
    showToast(`Product ${product.name} added`);
  };

  const addProductionOrder = (order: ProductionOrder) => {
    setProductionOrders((prev) => [order, ...prev]);
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: 'Created Production Order',
      summary: `Created ${order.orderNumber} for ${order.customer}`,
      entity: 'Production Order',
      entityId: order.orderNumber,
      previousValue: '—',
      newValue: order.status,
    });
    showToast(`${order.orderNumber} created`);
  };

  const updateInspectionStatus = (
    id: string,
    status: 'Passed' | 'Failed' | 'Rework',
    remarks?: string
  ) => {
    let targetJcId = '';
    let inspNum = id;
    setInspections((prev) =>
      prev.map((insp) => {
        if (insp.id !== id) return insp;
        targetJcId = insp.jobCardId;
        inspNum = insp.inspectionNumber;
        return { ...insp, status, remarks: remarks ?? insp.remarks };
      })
    );
    if (targetJcId) {
      const nextJcStatus: JobCardStatus =
        status === 'Passed' ? 'Completed' : status === 'Rework' ? 'Rework' : 'Delayed';
      const nextStage: JobCardLifecycleStage = status === 'Passed' ? 'Closed' : 'QC';
      updateJobCardStatus(targetJcId, nextJcStatus, nextStage);
    }
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: `QC ${status}`,
      summary: `${currentUser.name.split(' ')[0]} marked ${inspNum} as ${status}`,
      entity: 'Quality Inspection',
      entityId: inspNum,
      previousValue: 'Pending',
      newValue: status,
    });
    showToast(`Inspection ${inspNum} marked as ${status}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addMaterialRequest = (req: MaterialRequest) => {
    setMaterialRequests((prev) => [req, ...prev]);
    addActivity({
      user: currentUser.name,
      role: currentRole,
      action: 'Material Requested',
      summary: `Requested ${req.quantity} ${req.unit} of ${req.materialName}`,
      entity: 'Material Request',
      entityId: req.requestNumber,
      previousValue: '—',
      newValue: 'Pending',
    });
    showToast(`Material Request ${req.requestNumber} submitted`);
  };

  const updateMaterialRequestStatus = (
    id: string,
    status: MaterialRequest['status']
  ) => {
    setMaterialRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    showToast(`Material request updated to ${status}`);
  };

  // Collaboration Actions
  const sendMessage: AppStateContextValue['sendMessage'] = ({
    conversationId,
    relatedRecordId,
    body,
    mentions = [],
    attachments = [],
  }) => {
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId: conversationId || `conv-rec-${relatedRecordId || 'general'}`,
      relatedRecordId,
      senderName: currentUser.name,
      senderRole: currentRole,
      department: currentDept,
      body,
      mentions,
      attachments,
      timestamp: 'Just now',
    };
    setMessages((prev) => [...prev, newMsg]);

    if (conversationId) {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === conversationId
            ? { ...c, lastMessage: body, lastTimestamp: 'Just now' }
            : c
        )
      );
    }

    if (mentions.length > 0) {
      const ch = activeChannels();
      setCollabNotifications((prev) => [
        {
          id: `cn-${Date.now()}`,
          category: 'Mentions',
          department: currentDept,
          title: `Mentioned ${mentions.join(', ')}`,
          message: `${currentUser.name}: "${body}"`,
          relatedRecord: relatedRecordId,
          timestamp: 'Just now',
          read: false,
          linkTo: '/communication',
          channels: ch,
          deliverySummary: buildDeliverySummary(ch),
        },
        ...prev,
      ]);
    }
    showToast('Message posted');
  };

  const markConversationRead = (conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c))
    );
  };

  const createDepartmentRequest: AppStateContextValue['createDepartmentRequest'] = (
    req
  ) => {
    const nextNum = 112 + departmentRequests.length;
    const newReq: DepartmentRequest = {
      ...req,
      id: `dreq-${Date.now()}`,
      requestNumber: `REQ-${nextNum}`,
      requestedDate: '26 Dec 2026',
      createdAt: 'Just now',
      updatedAt: 'Just now',
    };
    setDepartmentRequests((prev) => [newReq, ...prev]);
    setCollabActivities((prev) => [
      {
        id: `ca-${Date.now()}`,
        fromDepartment: req.fromDepartment,
        toDepartment: req.toDepartment,
        summary: `${req.requestType} ${newReq.requestNumber} (${req.relatedRecord})`,
        relatedRecord: req.relatedRecord,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    const ch = activeChannels();
    setCollabNotifications((prev) => [
      {
        id: `cn-${Date.now()}`,
        category: 'Requests',
        department: req.toDepartment,
        title: `New ${req.requestType}`,
        message: `${newReq.requestNumber} from ${req.fromDepartment}: ${req.description}`,
        relatedRecord: req.relatedRecord,
        timestamp: 'Just now',
        read: false,
        linkTo: '/communication/requests',
        channels: ch,
        deliverySummary: buildDeliverySummary(ch),
      },
      ...prev,
    ]);
    showToast(`${newReq.requestNumber} submitted to ${req.toDepartment}`);
  };

  const updateDepartmentRequestStatus = (
    id: string,
    status: DepartmentRequestStatus
  ) => {
    let reqNum = id;
    setDepartmentRequests((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        reqNum = r.requestNumber;
        return { ...r, status, updatedAt: 'Just now' };
      })
    );
    showToast(`${reqNum} updated to ${status}`);
  };

  const createTask: AppStateContextValue['createTask'] = (task) => {
    const newTask: WorkflowTask = {
      ...task,
      id: `task-${Date.now()}`,
      createdBy: currentUser.name,
      createdAt: 'Just now',
    };
    setTasks((prev) => [newTask, ...prev]);
    const ch = activeChannels();
    setCollabNotifications((prev) => [
      {
        id: `cn-${Date.now()}`,
        category: 'Tasks',
        department: task.department,
        title: 'New Task Assigned',
        message: `"${task.title}" assigned to ${task.assignedTo}`,
        relatedRecord: task.relatedRecord,
        timestamp: 'Just now',
        read: false,
        linkTo: '/communication/tasks',
        channels: ch,
        deliverySummary: buildDeliverySummary(ch),
      },
      ...prev,
    ]);
    showToast(`Task "${task.title}" created`);
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    showToast(`Task marked as ${status}`);
  };

  const toggleTaskChecklist = (taskId: string, itemId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              checklist: t.checklist.map((c) =>
                c.id === itemId ? { ...c, done: !c.done } : c
              ),
            }
          : t
      )
    );
  };

  const createHandoff: AppStateContextValue['createHandoff'] = (handoff) => {
    const nextNum = 45 + handoffs.length;
    const newHo: HandoffRecord = {
      ...handoff,
      id: `ho-${Date.now()}`,
      handoffNumber: `HO-2026-0${nextNum}`,
      createdAt: 'Just now',
    };
    setHandoffs((prev) => [newHo, ...prev]);
    setCollabActivities((prev) => [
      {
        id: `ca-${Date.now()}`,
        fromDepartment: handoff.fromDepartment,
        toDepartment: handoff.toDepartment,
        summary: `Handoff ${newHo.handoffNumber} — ${handoff.relatedRecord}`,
        relatedRecord: handoff.relatedRecord,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Handoff ${newHo.handoffNumber} sent to ${handoff.toDepartment}`);
  };

  const updateHandoffStatus = (id: string, status: HandoffStatus) => {
    setHandoffs((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              status,
              acceptedAt: status === 'Accepted' ? 'Just now' : h.acceptedAt,
              completedAt: status === 'Completed' ? 'Just now' : h.completedAt,
              nextAction:
                status === 'Completed'
                  ? 'Handoff completed'
                  : status === 'Rejected' || status === 'Returned'
                  ? `Returned to ${h.fromDepartment}`
                  : h.nextAction,
            }
          : h
      )
    );
    showToast(`Handoff updated to ${status}`);
  };

  const uploadMockFile: AppStateContextValue['uploadMockFile'] = (file) => {
    const newFile: SharedFileRecord = {
      ...file,
      id: `file-${Date.now()}`,
      uploadedDate: '26 Dec 2026',
      archived: false,
      versions: [
        {
          version: file.version,
          uploadedBy: `${file.uploadedBy} (${file.department})`,
          uploadedAt: 'Just now',
          status: 'Current',
          notes: file.description || 'Uploaded via prototype',
        },
      ],
      annotations: file.isImage ? [] : undefined,
    };
    setSharedFiles((prev) => [newFile, ...prev]);
    showToast(`Uploaded ${newFile.name}`);
    return newFile;
  };

  const createFileVersion = (fileId: string, notes: string) => {
    setSharedFiles((prev) =>
      prev.map((f) => {
        if (f.id !== fileId) return f;
        const nextVerNum = f.versions.length + 1;
        const nextVer = `v${nextVerNum}`;
        return {
          ...f,
          version: nextVer,
          uploadedDate: '26 Dec 2026',
          versions: [
            {
              version: nextVer,
              uploadedBy: `${currentUser.name} (${currentDept})`,
              uploadedAt: 'Just now',
              status: 'Current',
              notes: notes || `Updated to ${nextVer}`,
            },
            ...f.versions.map((v) => ({ ...v, status: 'Archived' as const })),
          ],
        };
      })
    );
    showToast('New file version saved (previous archived)');
  };

  const archiveFile = (fileId: string) => {
    setSharedFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, archived: !f.archived } : f))
    );
    showToast('File archive status updated');
  };

  const addImageAnnotation: AppStateContextValue['addImageAnnotation'] = (
    fileId,
    annotation
  ) => {
    const newAnn: ImageAnnotation = {
      ...annotation,
      id: `ann-${Date.now()}`,
      author: currentUser.name,
      createdAt: 'Just now',
    };
    setSharedFiles((prev) =>
      prev.map((f) =>
        f.id === fileId
          ? { ...f, annotations: [...(f.annotations || []), newAnn] }
          : f
      )
    );
    showToast(`Saved defect annotation (${newAnn.label})`);
  };

  const markCollabNotificationRead = (id: string) => {
    setCollabNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllCollabNotificationsRead = () => {
    setCollabNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateNotificationChannels = (next: NotificationChannelConfig) => {
    setNotificationChannels(next);
    showToast('Email & Telegram notification settings updated');
  };

  const sendTestChannelAlert = (channel: 'Email' | 'Telegram') => {
    const channels: NotificationChannel[] = ['In-App', channel];
    const target =
      channel === 'Email'
        ? notificationChannels.emailRecipients.split(',')[0].trim()
        : notificationChannels.telegramTarget;
    setCollabNotifications((prev) => [
      {
        id: `cn-test-${Date.now()}`,
        category: 'Production',
        department: currentDept,
        title: `Test ${channel} Alert Dispatched`,
        message: `Simulated ${channel} alert sent to ${target} for JC-1026 status update.`,
        relatedRecord: 'JC-1026',
        timestamp: 'Just now',
        read: false,
        linkTo: '/communication/notifications',
        channels,
        deliverySummary:
          channel === 'Email' ? 'Email sent' : 'Telegram delivered',
      },
      ...prev,
    ]);
    showToast(`Test ${channel} notification sent to ${target}`);
  };

  return (
    <AppStateContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentUser,
        sidebarCollapsed,
        setSidebarCollapsed,
        jobCards,
        addJobCard,
        updateJobCardStatus,
        products,
        addProduct,
        productionOrders,
        addProductionOrder,
        inspections,
        updateInspectionStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        activities,
        addActivity,
        materialRequests,
        addMaterialRequest,
        updateMaterialRequestStatus,
        rawMaterials: RAW_MATERIALS,
        users: USERS,
        globalSearchOpen,
        setGlobalSearchOpen,
        toastMessage,
        showToast,
        conversations,
        messages,
        sendMessage,
        markConversationRead,
        departmentRequests,
        createDepartmentRequest,
        updateDepartmentRequestStatus,
        tasks,
        createTask,
        updateTaskStatus,
        toggleTaskChecklist,
        handoffs,
        createHandoff,
        updateHandoffStatus,
        sharedFiles,
        uploadMockFile,
        createFileVersion,
        archiveFile,
        addImageAnnotation,
        collabNotifications,
        markCollabNotificationRead,
        markAllCollabNotificationsRead,
        collabActivities,
        notificationChannels,
        updateNotificationChannels,
        sendTestChannelAlert,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
};
