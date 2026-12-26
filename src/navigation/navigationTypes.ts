import { LucideIcon } from 'lucide-react';
import { RoleKey } from '../types/lps';

export interface NavSubmodule {
  id: string;
  label: string;
  path: string;
  /** Optional additional path prefixes that should mark this submodule active (e.g., detail routes) */
  matchPrefixes?: string[];
  /** Optional role-specific label override (e.g., "My Job Cards" for Operator) */
  roleLabels?: Partial<Record<RoleKey, string>>;
}

export interface NavModule {
  id: string;
  label: string;
  icon: LucideIcon;
  items: NavSubmodule[];
}
