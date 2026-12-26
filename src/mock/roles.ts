import { PermissionRow, RoleDefinition, RoleKey } from '../types/lps';

export const ROLES: RoleDefinition[] = [
  {
    key: 'Super Admin',
    description: 'Full system governance, security policies, user & role administration across all plants.',
    scope: 'All',
    userCount: 2,
    primaryFocus: 'System Governance & Access Control',
  },
  {
    key: 'Production Manager',
    description: 'End-to-end production oversight, job card approval, capacity planning, and analytics.',
    scope: 'Plant',
    userCount: 3,
    primaryFocus: 'Plant Output & Job Card Execution',
  },
  {
    key: 'Supervisor',
    description: 'Shift-level work center scheduling, operator assignment, and material requisitions.',
    scope: 'Department',
    userCount: 6,
    primaryFocus: 'Shift Execution & Work Centers',
  },
  {
    key: 'Operator',
    description: 'Execute assigned job cards, log production quantities, and record material consumption.',
    scope: 'Assigned',
    userCount: 28,
    primaryFocus: 'Assigned Job Cards & Machine Run',
  },
  {
    key: 'Quality Manager',
    description: 'Manage QC inspections, approve/reject batches, and oversee rework & rejection logs.',
    scope: 'Plant',
    userCount: 4,
    primaryFocus: 'Inspections, Rework & Compliance',
  },
  {
    key: 'Store / Materials',
    description: 'Manage raw material stock, approve material requests, and track shop-floor consumption.',
    scope: 'Plant',
    userCount: 5,
    primaryFocus: 'Inventory & Material Issue',
  },
  {
    key: 'Sales',
    description: 'Track customer production orders, delivery timelines, and product specifications.',
    scope: 'Department',
    userCount: 4,
    primaryFocus: 'Customer Orders & Product Catalog',
  },
  {
    key: 'Viewer',
    description: 'Read-only visibility into production dashboards, reports, and quality metrics.',
    scope: 'Team',
    userCount: 7,
    primaryFocus: 'Executive Read-Only Reporting',
  },
];

export const PERMISSION_MATRIX: Record<RoleKey, PermissionRow[]> = {
  'Super Admin': [
    { resource: 'Job Cards', view: true, create: true, edit: true, approve: true, execute: true, scope: 'All' },
    { resource: 'Production Orders', view: true, create: true, edit: true, approve: true, execute: true, scope: 'All' },
    { resource: 'Products', view: true, create: true, edit: true, approve: true, execute: false, scope: 'All' },
    { resource: 'Quality & QC', view: true, create: true, edit: true, approve: true, execute: true, scope: 'All' },
    { resource: 'Materials & Stock', view: true, create: true, edit: true, approve: true, execute: true, scope: 'All' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'All' },
    { resource: 'Administration', view: true, create: true, edit: true, approve: true, execute: true, scope: 'All' },
  ],
  'Production Manager': [
    { resource: 'Job Cards', view: true, create: true, edit: true, approve: true, execute: true, scope: 'Plant' },
    { resource: 'Production Orders', view: true, create: true, edit: true, approve: true, execute: true, scope: 'Plant' },
    { resource: 'Products', view: true, create: true, edit: true, approve: true, execute: false, scope: 'Plant' },
    { resource: 'Quality & QC', view: true, create: false, edit: true, approve: true, execute: true, scope: 'Plant' },
    { resource: 'Materials & Stock', view: true, create: true, edit: true, approve: false, execute: true, scope: 'Plant' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Administration', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Department' },
  ],
  Supervisor: [
    { resource: 'Job Cards', view: true, create: true, edit: true, approve: false, execute: true, scope: 'Department' },
    { resource: 'Production Orders', view: true, create: false, edit: false, approve: false, execute: true, scope: 'Department' },
    { resource: 'Products', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Quality & QC', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Department' },
    { resource: 'Materials & Stock', view: true, create: true, edit: false, approve: false, execute: true, scope: 'Department' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Department' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
  Operator: [
    { resource: 'Job Cards', view: true, create: false, edit: true, approve: false, execute: true, scope: 'Assigned' },
    { resource: 'Production Orders', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Products', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Assigned' },
    { resource: 'Quality & QC', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Materials & Stock', view: true, create: true, edit: false, approve: false, execute: true, scope: 'Assigned' },
    { resource: 'Analytics', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
  'Quality Manager': [
    { resource: 'Job Cards', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Production Orders', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Products', view: true, create: false, edit: true, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Quality & QC', view: true, create: true, edit: true, approve: true, execute: true, scope: 'Plant' },
    { resource: 'Materials & Stock', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
  'Store / Materials': [
    { resource: 'Job Cards', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Production Orders', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Products', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Quality & QC', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Materials & Stock', view: true, create: true, edit: true, approve: true, execute: true, scope: 'Plant' },
    { resource: 'Analytics', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
  Sales: [
    { resource: 'Job Cards', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Department' },
    { resource: 'Production Orders', view: true, create: true, edit: true, approve: false, execute: false, scope: 'Department' },
    { resource: 'Products', view: true, create: true, edit: true, approve: false, execute: false, scope: 'Plant' },
    { resource: 'Quality & QC', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Materials & Stock', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Department' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
  Viewer: [
    { resource: 'Job Cards', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Production Orders', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Products', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Quality & QC', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Materials & Stock', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Analytics', view: true, create: false, edit: false, approve: false, execute: false, scope: 'Team' },
    { resource: 'Administration', view: false, create: false, edit: false, approve: false, execute: false, scope: 'Own' },
  ],
};

export interface NavItemConfig {
  label: string;
  path: string;
  iconName: string;
  badge?: string;
}

export interface NavGroupConfig {
  group: string;
  items: NavItemConfig[];
}

export const ROLE_NAVIGATION: Record<RoleKey, NavGroupConfig[]> = {
  'Super Admin': [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'Production Overview', path: '/production/overview', iconName: 'Factory' },
        { label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
        { label: 'Production Orders', path: '/production/orders', iconName: 'FileSpreadsheet' },
        { label: 'Schedule', path: '/production/schedule', iconName: 'CalendarRange' },
        { label: 'Work Centers', path: '/production/work-centers', iconName: 'Cpu' },
      ],
    },
    {
      group: 'PRODUCTS',
      items: [
        { label: 'Products', path: '/products', iconName: 'Package' },
        { label: 'Categories', path: '/products?tab=categories', iconName: 'Tags' },
        { label: 'Specifications', path: '/products?tab=specifications', iconName: 'FileText' },
        { label: 'Pending Approvals', path: '/products?tab=approvals', iconName: 'Clock' },
      ],
    },
    {
      group: 'MATERIALS',
      items: [
        { label: 'Raw Materials', path: '/materials', iconName: 'Boxes' },
        { label: 'Stock', path: '/materials?tab=stock', iconName: 'Warehouse' },
        { label: 'Material Requests', path: '/materials?tab=requests', iconName: 'ArrowUpRight' },
        { label: 'Material Consumption', path: '/materials?tab=consumption', iconName: 'Flame' },
      ],
    },
    {
      group: 'QUALITY',
      items: [
        { label: 'QC Dashboard', path: '/quality', iconName: 'ShieldCheck' },
        { label: 'Inspections', path: '/quality?tab=inspections', iconName: 'ClipboardCheck' },
        { label: 'Rework', path: '/quality?tab=rework', iconName: 'RotateCcw' },
        { label: 'Rejected Output', path: '/quality?tab=rejected', iconName: 'XOctagon' },
      ],
    },
    {
      group: 'ANALYTICS',
      items: [
        { label: 'Production', path: '/analytics', iconName: 'BarChart3' },
        { label: 'Quality', path: '/analytics?tab=quality', iconName: 'TrendingUp' },
        { label: 'Efficiency', path: '/analytics?tab=efficiency', iconName: 'Gauge' },
        { label: 'Product Search', path: '/analytics?tab=product-search', iconName: 'Search' },
      ],
    },
    {
      group: 'ACTIVITY',
      items: [
        { label: 'Activity Log', path: '/activity', iconName: 'Activity' },
        { label: 'Audit Trail', path: '/activity?tab=audit', iconName: 'History' },
      ],
    },
    {
      group: 'ADMINISTRATION',
      items: [
        { label: 'Users', path: '/admin?tab=users', iconName: 'Users' },
        { label: 'Roles', path: '/admin?tab=roles', iconName: 'Shield' },
        { label: 'Permissions', path: '/admin?tab=permissions', iconName: 'KeyRound' },
        { label: 'Settings', path: '/admin?tab=settings', iconName: 'Settings' },
      ],
    },
  ],
  'Production Manager': [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'Production Overview', path: '/production/overview', iconName: 'Factory' },
        { label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
        { label: 'Production Orders', path: '/production/orders', iconName: 'FileSpreadsheet' },
        { label: 'Schedule', path: '/production/schedule', iconName: 'CalendarRange' },
        { label: 'Work Centers', path: '/production/work-centers', iconName: 'Cpu' },
      ],
    },
    {
      group: 'PRODUCTS',
      items: [
        { label: 'Products', path: '/products', iconName: 'Package' },
        { label: 'Categories', path: '/products?tab=categories', iconName: 'Tags' },
        { label: 'Specifications', path: '/products?tab=specifications', iconName: 'FileText' },
        { label: 'Pending Approvals', path: '/products?tab=approvals', iconName: 'Clock' },
      ],
    },
    {
      group: 'MATERIALS',
      items: [
        { label: 'Raw Materials', path: '/materials', iconName: 'Boxes' },
        { label: 'Stock', path: '/materials?tab=stock', iconName: 'Warehouse' },
        { label: 'Material Requests', path: '/materials?tab=requests', iconName: 'ArrowUpRight' },
        { label: 'Material Consumption', path: '/materials?tab=consumption', iconName: 'Flame' },
      ],
    },
    {
      group: 'QUALITY',
      items: [
        { label: 'QC Dashboard', path: '/quality', iconName: 'ShieldCheck' },
        { label: 'Inspections', path: '/quality?tab=inspections', iconName: 'ClipboardCheck' },
        { label: 'Rework', path: '/quality?tab=rework', iconName: 'RotateCcw' },
        { label: 'Rejected Output', path: '/quality?tab=rejected', iconName: 'XOctagon' },
      ],
    },
    {
      group: 'ANALYTICS',
      items: [
        { label: 'Production', path: '/analytics', iconName: 'BarChart3' },
        { label: 'Quality', path: '/analytics?tab=quality', iconName: 'TrendingUp' },
        { label: 'Efficiency', path: '/analytics?tab=efficiency', iconName: 'Gauge' },
        { label: 'Product Search', path: '/analytics?tab=product-search', iconName: 'Search' },
      ],
    },
    {
      group: 'ACTIVITY',
      items: [
        { label: 'Activity Log', path: '/activity', iconName: 'Activity' },
        { label: 'Audit Trail', path: '/activity?tab=audit', iconName: 'History' },
      ],
    },
    {
      group: 'ADMINISTRATION',
      items: [
        { label: 'Users', path: '/admin?tab=users', iconName: 'Users' },
        { label: 'Roles', path: '/admin?tab=roles', iconName: 'Shield' },
        { label: 'Permissions', path: '/admin?tab=permissions', iconName: 'KeyRound' },
        { label: 'Settings', path: '/admin?tab=settings', iconName: 'Settings' },
      ],
    },
  ],
  Supervisor: [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'Production Overview', path: '/production/overview', iconName: 'Factory' },
        { label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
        { label: 'Schedule', path: '/production/schedule', iconName: 'CalendarRange' },
        { label: 'Work Centers', path: '/production/work-centers', iconName: 'Cpu' },
      ],
    },
    {
      group: 'MATERIALS',
      items: [
        { label: 'Raw Materials', path: '/materials', iconName: 'Boxes' },
        { label: 'Material Requests', path: '/materials?tab=requests', iconName: 'ArrowUpRight' },
      ],
    },
    {
      group: 'QUALITY',
      items: [{ label: 'QC Dashboard', path: '/quality', iconName: 'ShieldCheck' }],
    },
    {
      group: 'ACTIVITY',
      items: [{ label: 'Activity Log', path: '/activity', iconName: 'Activity' }],
    },
  ],
  Operator: [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'My Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
        { label: 'Schedule', path: '/production/schedule', iconName: 'CalendarRange' },
        { label: 'Work Centers', path: '/production/work-centers', iconName: 'Cpu' },
      ],
    },
    {
      group: 'MATERIALS',
      items: [
        { label: 'Stock', path: '/materials?tab=stock', iconName: 'Warehouse' },
        { label: 'Material Consumption', path: '/materials?tab=consumption', iconName: 'Flame' },
      ],
    },
    {
      group: 'ACTIVITY',
      items: [{ label: 'Activity Log', path: '/activity', iconName: 'Activity' }],
    },
  ],
  'Quality Manager': [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'QUALITY',
      items: [
        { label: 'QC Dashboard', path: '/quality', iconName: 'ShieldCheck' },
        { label: 'Inspections', path: '/quality?tab=inspections', iconName: 'ClipboardCheck' },
        { label: 'Rework', path: '/quality?tab=rework', iconName: 'RotateCcw' },
        { label: 'Rejected Output', path: '/quality?tab=rejected', iconName: 'XOctagon' },
      ],
    },
    {
      group: 'PRODUCTION',
      items: [{ label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' }],
    },
    {
      group: 'REPORTS',
      items: [
        { label: 'Quality Analytics', path: '/analytics?tab=quality', iconName: 'TrendingUp' },
        { label: 'Efficiency', path: '/analytics?tab=efficiency', iconName: 'Gauge' },
      ],
    },
    {
      group: 'ACTIVITY',
      items: [
        { label: 'Activity Log', path: '/activity', iconName: 'Activity' },
        { label: 'Audit Trail', path: '/activity?tab=audit', iconName: 'History' },
      ],
    },
  ],
  'Store / Materials': [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'MATERIALS',
      items: [
        { label: 'Raw Materials', path: '/materials', iconName: 'Boxes' },
        { label: 'Stock', path: '/materials?tab=stock', iconName: 'Warehouse' },
        { label: 'Material Requests', path: '/materials?tab=requests', iconName: 'ArrowUpRight' },
        { label: 'Material Consumption', path: '/materials?tab=consumption', iconName: 'Flame' },
      ],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
        { label: 'Production Orders', path: '/production/orders', iconName: 'FileSpreadsheet' },
      ],
    },
    {
      group: 'ACTIVITY',
      items: [{ label: 'Activity Log', path: '/activity', iconName: 'Activity' }],
    },
  ],
  Sales: [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [{ label: 'Production Orders', path: '/production/orders', iconName: 'FileSpreadsheet' }],
    },
    {
      group: 'PRODUCTS',
      items: [
        { label: 'Products', path: '/products', iconName: 'Package' },
        { label: 'Categories', path: '/products?tab=categories', iconName: 'Tags' },
        { label: 'Specifications', path: '/products?tab=specifications', iconName: 'FileText' },
        { label: 'Pending Approvals', path: '/products?tab=approvals', iconName: 'Clock' },
      ],
    },
    {
      group: 'ANALYTICS',
      items: [{ label: 'Production', path: '/analytics', iconName: 'BarChart3' }],
    },
    {
      group: 'ACTIVITY',
      items: [{ label: 'Activity Log', path: '/activity', iconName: 'Activity' }],
    },
  ],
  Viewer: [
    {
      group: 'OVERVIEW',
      items: [{ label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' }],
    },
    {
      group: 'PRODUCTION',
      items: [
        { label: 'Production Overview', path: '/production/overview', iconName: 'Factory' },
        { label: 'Job Cards', path: '/production/job-cards', iconName: 'ClipboardList' },
      ],
    },
    {
      group: 'QUALITY',
      items: [{ label: 'QC Dashboard', path: '/quality', iconName: 'ShieldCheck' }],
    },
    {
      group: 'ANALYTICS',
      items: [
        { label: 'Production', path: '/analytics', iconName: 'BarChart3' },
        { label: 'Quality', path: '/analytics?tab=quality', iconName: 'TrendingUp' },
      ],
    },
  ],
};
