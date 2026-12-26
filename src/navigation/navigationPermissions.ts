import { RoleKey } from '../types/lps';
import { NAVIGATION_MODULES } from './navigationConfig';
import { NavModule } from './navigationTypes';

/**
 * Centralized role-based module & submodule visibility.
 * Keeps permission filtering out of individual UI components.
 */
const ROLE_MODULE_ACCESS: Record<
  RoleKey,
  {
    modules: string[];
    /** Optional per-module submodule allowlist; omit to allow all submodules in that module */
    submodules?: Record<string, string[]>;
  }
> = {
  'Super Admin': {
    modules: [
      'overview',
      'production',
      'products',
      'materials',
      'quality',
      'collaboration',
      'analytics',
      'activity',
      'administration',
      'ai-operations',
    ],
  },
  'Production Manager': {
    modules: [
      'overview',
      'production',
      'products',
      'materials',
      'quality',
      'collaboration',
      'analytics',
      'activity',
      'administration',
      'ai-operations',
    ],
  },
  Supervisor: {
    modules: [
      'overview',
      'production',
      'materials',
      'quality',
      'collaboration',
      'activity',
      'ai-operations',
    ],
    submodules: {
      production: [
        'production-overview',
        'job-cards',
        'production-schedule',
        'work-centers',
      ],
      materials: ['raw-materials', 'material-requests'],
      quality: ['quality-dashboard'],
      collaboration: [
        'comm-center',
        'comm-requests',
        'comm-tasks',
        'comm-handoffs',
        'comm-files',
        'comm-notifications',
      ],
      activity: ['activity-log'],
    },
  },
  Operator: {
    modules: ['overview', 'production', 'materials', 'collaboration', 'activity'],
    submodules: {
      production: ['job-cards', 'production-schedule', 'work-centers'],
      materials: ['materials-inventory', 'material-consumption'],
      collaboration: ['comm-center', 'comm-tasks', 'comm-handoffs', 'comm-notifications'],
      activity: ['activity-log'],
    },
  },
  'Quality Manager': {
    modules: ['overview', 'production', 'quality', 'collaboration', 'analytics', 'activity', 'ai-operations'],
    submodules: {
      production: ['job-cards'],
      collaboration: [
        'comm-center',
        'comm-requests',
        'comm-tasks',
        'comm-handoffs',
        'comm-files',
        'comm-notifications',
      ],
      analytics: ['analytics-quality', 'analytics-efficiency'],
    },
  },
  'Store / Materials': {
    modules: ['overview', 'materials', 'products', 'production', 'collaboration', 'activity', 'ai-operations'],
    submodules: {
      production: ['job-cards', 'production-orders'],
      products: ['products-list'],
      collaboration: [
        'comm-center',
        'comm-requests',
        'comm-tasks',
        'comm-files',
        'comm-notifications',
      ],
      activity: ['activity-log'],
    },
  },
  Sales: {
    modules: ['overview', 'production', 'products', 'collaboration', 'analytics', 'activity'],
    submodules: {
      production: ['production-orders'],
      collaboration: ['comm-center', 'comm-files', 'comm-notifications'],
      analytics: ['analytics-production'],
      activity: ['activity-log'],
    },
  },
  Viewer: {
    modules: ['overview', 'production', 'quality', 'collaboration', 'analytics'],
    submodules: {
      production: ['production-overview', 'job-cards'],
      quality: ['quality-dashboard'],
      collaboration: ['comm-center', 'comm-files'],
      analytics: ['analytics-production', 'analytics-quality'],
    },
  },
};

export function getAuthorizedNavigation(role: RoleKey): NavModule[] {
  const policy = ROLE_MODULE_ACCESS[role] || ROLE_MODULE_ACCESS['Production Manager'];

  return NAVIGATION_MODULES.filter((mod) => policy.modules.includes(mod.id))
    .map((mod) => {
      const allowedSubmodules = policy.submodules?.[mod.id];
      const items = (
        allowedSubmodules
          ? mod.items.filter((item) => allowedSubmodules.includes(item.id))
          : mod.items
      ).map((item) => ({
        ...item,
        label: item.roleLabels?.[role] || item.label,
      }));

      return { ...mod, items };
    })
    .filter((mod) => mod.items.length > 0);
}
