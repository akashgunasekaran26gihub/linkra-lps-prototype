import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Minus, Shield } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PERMISSION_MATRIX, ROLES } from '../mock/roles';
import { PageHeader } from '../components/ui/PageHeader';
import { Tabs } from '../components/ui/Tabs';
import { Column, DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { RoleKey, User } from '../types/lps';

export const AdminPage: React.FC = () => {
  const { users, showToast, notificationChannels } = useAppState();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'users';
  const [selectedRoleForMatrix, setSelectedRoleForMatrix] =
    useState<RoleKey>('Production Manager');

  const userColumns: Column<User>[] = [
    {
      key: 'name',
      header: 'Name',
      render: (u) => (
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#172B3A] text-xs font-semibold text-white">
            {u.avatarInitials}
          </div>
          <div>
            <p className="font-medium text-[#17212B]">{u.name}</p>
            <p className="text-[11px] text-[#667085]">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (u) => (
        <span className="rounded-md bg-[#F6F8FA] px-2 py-1 text-xs font-semibold text-[#172B3A] border border-[#E3E8ED]">
          {u.role}
        </span>
      ),
    },
    {
      key: 'department',
      header: 'Department',
      render: (u) => <span className="text-xs text-[#667085]">{u.department}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (u) => <StatusBadge status={u.status} />,
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      render: (u) => <span className="text-xs text-[#667085]">{u.lastActive}</span>,
    },
  ];

  const matrixRows = PERMISSION_MATRIX[selectedRoleForMatrix] || [];

  const renderBool = (val: boolean) =>
    val ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
        <Check className="h-3.5 w-3.5" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center text-[#98A2B3]">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Administration"
        subtitle="Manage users, role definitions, granular permissions, and plant settings"
        breadcrumbs={[{ label: 'Administration' }]}
      />

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'users' ? {} : { tab })}
        tabs={[
          { key: 'users', label: 'Users', count: users.length },
          { key: 'roles', label: 'Roles', count: ROLES.length },
          { key: 'permissions', label: 'Permissions' },
          { key: 'settings', label: 'Settings' },
        ]}
      />

      {activeTab === 'users' && (
        <DataTable columns={userColumns} data={users} keyExtractor={(u) => u.id} />
      )}

      {activeTab === 'roles' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((r) => (
            <div
              key={r.key}
              onClick={() => {
                setSelectedRoleForMatrix(r.key);
                setSearchParams({ tab: 'permissions' });
              }}
              className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-5 hover:border-[#167C80] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172B3A] text-white">
                    <Shield className="h-4 w-4" />
                  </div>
                  <span className="rounded bg-[#167C80]/10 px-2 py-0.5 text-[11px] font-semibold text-[#167C80]">
                    Scope: {r.scope}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-semibold text-[#17212B]">
                  {r.key}
                </h3>
                <p className="mt-1 text-xs text-[#667085]">{r.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E3E8ED] pt-3 text-xs">
                <span className="text-[#667085]">{r.userCount} users</span>
                <span className="font-medium text-[#167C80]">View permissions →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'permissions' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E3E8ED] bg-white p-4">
            <div>
              <p className="text-sm font-semibold text-[#17212B]">
                Permission Matrix
              </p>
              <p className="text-xs text-[#667085]">
                Select a role to inspect resource-level actions and data scope
              </p>
            </div>
            <select
              value={selectedRoleForMatrix}
              onChange={(e) => setSelectedRoleForMatrix(e.target.value as RoleKey)}
              className="h-9 rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] px-3 text-xs font-semibold text-[#172B3A]"
            >
              {ROLES.map((r) => (
                <option key={r.key} value={r.key}>
                  Role: {r.key}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E3E8ED] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E3E8ED] bg-[#F6F8FA] text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                    <th className="px-5 py-3">Resource</th>
                    <th className="px-4 py-3 text-center">View</th>
                    <th className="px-4 py-3 text-center">Create</th>
                    <th className="px-4 py-3 text-center">Edit</th>
                    <th className="px-4 py-3 text-center">Approve</th>
                    <th className="px-4 py-3 text-center">Execute</th>
                    <th className="px-5 py-3">Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8ED]">
                  {matrixRows.map((row) => (
                    <tr key={row.resource}>
                      <td className="px-5 py-3 font-medium text-[#17212B]">
                        {row.resource}
                      </td>
                      <td className="px-4 py-3 text-center">{renderBool(row.view)}</td>
                      <td className="px-4 py-3 text-center">{renderBool(row.create)}</td>
                      <td className="px-4 py-3 text-center">{renderBool(row.edit)}</td>
                      <td className="px-4 py-3 text-center">{renderBool(row.approve)}</td>
                      <td className="px-4 py-3 text-center">{renderBool(row.execute)}</td>
                      <td className="px-5 py-3">
                        <span className="rounded bg-[#F6F8FA] px-2 py-0.5 text-xs font-medium text-[#172B3A] border border-[#E3E8ED]">
                          {row.scope}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 space-y-4 max-w-2xl">
          <h3 className="text-sm font-semibold text-[#17212B]">
            Plant & Workflow Settings
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-[#E3E8ED] pb-3">
              <div>
                <p className="font-medium">Default Plant</p>
                <p className="text-xs text-[#667085]">
                  Primary manufacturing facility for Job Card numbering
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#172B3A]">
                Main Plant (LNK-01)
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E3E8ED] pb-3">
              <div>
                <p className="font-medium">Mandatory QC Gate</p>
                <p className="text-xs text-[#667085]">
                  Require QC inspection approval before closing Job Cards
                </p>
              </div>
              <span className="rounded-full bg-[#16A34A]/10 px-2.5 py-0.5 text-xs font-semibold text-[#16A34A]">
                Enabled
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#E3E8ED] pb-3">
              <div>
                <p className="font-medium">Email &amp; Telegram Alerts</p>
                <p className="text-xs text-[#667085]">
                  Mail: {notificationChannels.emailEnabled ? 'Enabled' : 'Disabled'} · Telegram:{' '}
                  {notificationChannels.telegramEnabled ? 'Enabled' : 'Disabled'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/communication/notifications')}
                className="rounded-md border border-[#E3E8ED] px-2.5 py-1 text-xs font-semibold text-[#167C80] hover:border-[#167C80]"
              >
                Configure
              </button>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => showToast('System settings saved (prototype)')}
                className="rounded-lg bg-[#172B3A] px-4 py-2 text-xs font-semibold text-white"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
