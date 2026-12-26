import {
  BarChart3,
  Boxes,
  ClipboardCheck,
  Factory,
  History,
  LayoutDashboard,
  MessageSquare,
  Package,
  Settings,
  Sparkles,
} from 'lucide-react';
import { NavModule } from './navigationTypes';

export const NAVIGATION_MODULES: NavModule[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        path: '/dashboard',
        matchPrefixes: ['/'],
      },
    ],
  },
  {
    id: 'production',
    label: 'Production',
    icon: Factory,
    items: [
      {
        id: 'production-overview',
        label: 'Production Overview',
        path: '/production/overview',
      },
      {
        id: 'job-cards',
        label: 'Job Cards',
        path: '/production/job-cards',
        matchPrefixes: ['/production/job-cards'],
        roleLabels: {
          Operator: 'My Job Cards',
        },
      },
      {
        id: 'production-orders',
        label: 'Production Orders',
        path: '/production/orders',
      },
      {
        id: 'production-schedule',
        label: 'Production Schedule',
        path: '/production/schedule',
      },
      {
        id: 'work-centers',
        label: 'Work Centers',
        path: '/production/work-centers',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package,
    items: [
      {
        id: 'products-list',
        label: 'Products',
        path: '/products',
        matchPrefixes: ['/products/'],
      },
      {
        id: 'product-categories',
        label: 'Categories',
        path: '/products?tab=categories',
      },
      {
        id: 'product-specifications',
        label: 'Specifications',
        path: '/products?tab=specifications',
      },
      {
        id: 'product-approvals',
        label: 'Pending Approvals',
        path: '/products?tab=approvals',
      },
    ],
  },
  {
    id: 'materials',
    label: 'Materials',
    icon: Boxes,
    items: [
      {
        id: 'materials-inventory',
        label: 'Inventory',
        path: '/materials?tab=stock',
      },
      {
        id: 'raw-materials',
        label: 'Raw Materials',
        path: '/materials',
      },
      {
        id: 'material-requests',
        label: 'Material Requests',
        path: '/materials?tab=requests',
      },
      {
        id: 'material-consumption',
        label: 'Material Consumption',
        path: '/materials?tab=consumption',
      },
    ],
  },
  {
    id: 'quality',
    label: 'Quality',
    icon: ClipboardCheck,
    items: [
      {
        id: 'quality-dashboard',
        label: 'Quality Dashboard',
        path: '/quality',
      },
      {
        id: 'quality-inspections',
        label: 'Inspections',
        path: '/quality?tab=inspections',
        matchPrefixes: ['/quality/inspection/'],
      },
      {
        id: 'quality-rejected',
        label: 'Rejected',
        path: '/quality?tab=rejected',
      },
      {
        id: 'quality-rework',
        label: 'Rework',
        path: '/quality?tab=rework',
      },
    ],
  },
  {
    id: 'collaboration',
    label: 'Collaboration & Workflow',
    icon: MessageSquare,
    items: [
      {
        id: 'comm-center',
        label: 'Communication Center',
        path: '/communication',
      },
      {
        id: 'comm-requests',
        label: 'Department Requests',
        path: '/communication/requests',
      },
      {
        id: 'comm-tasks',
        label: 'Tasks',
        path: '/communication/tasks',
      },
      {
        id: 'comm-handoffs',
        label: 'Handoffs',
        path: '/communication/handoffs',
      },
      {
        id: 'comm-files',
        label: 'Shared Files',
        path: '/communication/files',
      },
      {
        id: 'comm-notifications',
        label: 'Notifications',
        path: '/communication/notifications',
      },
    ],
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    items: [
      {
        id: 'analytics-production',
        label: 'Production Analytics',
        path: '/analytics',
      },
      {
        id: 'analytics-quality',
        label: 'Quality Analytics',
        path: '/analytics?tab=quality',
      },
      {
        id: 'analytics-efficiency',
        label: 'Efficiency',
        path: '/analytics?tab=efficiency',
      },
      {
        id: 'analytics-product-search',
        label: 'Product Search Analytics',
        path: '/analytics?tab=product-search',
      },
    ],
  },
  {
    id: 'activity',
    label: 'Activity',
    icon: History,
    items: [
      {
        id: 'activity-log',
        label: 'Activity Log',
        path: '/activity',
      },
      {
        id: 'audit-trail',
        label: 'Audit Trail',
        path: '/activity?tab=audit',
      },
    ],
  },
  {
    id: 'administration',
    label: 'Administration',
    icon: Settings,
    items: [
      {
        id: 'admin-users',
        label: 'Users',
        path: '/admin?tab=users',
      },
      {
        id: 'admin-roles',
        label: 'Roles',
        path: '/admin?tab=roles',
      },
      {
        id: 'admin-permissions',
        label: 'Permissions',
        path: '/admin?tab=permissions',
      },
      {
        id: 'admin-settings',
        label: 'Settings',
        path: '/admin?tab=settings',
      },
    ],
  },
  // AI Operations MUST remain last
  {
    id: 'ai-operations',
    label: 'AI Operations',
    icon: Sparkles,
    items: [
      {
        id: 'ai-command-center',
        label: 'AI Command Center',
        path: '/ai',
      },
      {
        id: 'ai-actions',
        label: 'AI Actions',
        path: '/ai/actions',
      },
      {
        id: 'ai-risks',
        label: 'Risk Radar',
        path: '/ai/risks',
      },
      {
        id: 'ai-recommendations',
        label: 'Recommendations',
        path: '/ai/recommendations',
      },
      {
        id: 'ai-automation',
        label: 'Automation Rules',
        path: '/ai/automation',
      },
      {
        id: 'ai-history',
        label: 'AI History',
        path: '/ai/history',
      },
    ],
  },
];
