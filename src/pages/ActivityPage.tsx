import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { Tabs } from '../components/ui/Tabs';
import { Timeline } from '../components/ui/Timeline';
import { Column, DataTable } from '../components/ui/DataTable';
import { ActivityEntry } from '../types/lps';

export const ActivityPage: React.FC = () => {
  const { activities } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'log';

  const auditColumns: Column<ActivityEntry>[] = [
    {
      key: 'user',
      header: 'User',
      render: (a) => (
        <div>
          <p className="font-medium text-[#17212B]">{a.user}</p>
          <p className="text-[11px] text-[#667085]">{a.role}</p>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      render: (a) => <span className="text-xs font-semibold">{a.action}</span>,
    },
    {
      key: 'entity',
      header: 'Entity',
      render: (a) => <span className="text-xs text-[#667085]">{a.entity}</span>,
    },
    {
      key: 'entityId',
      header: 'Entity ID',
      render: (a) => (
        <span className="font-mono text-xs font-semibold text-[#167C80]">
          {a.entityId}
        </span>
      ),
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      render: (a) => <span className="text-xs text-[#667085]">{a.timestamp}</span>,
    },
    {
      key: 'prev',
      header: 'Previous Value',
      render: (a) => (
        <span className="font-mono text-xs text-[#667085]">
          {a.previousValue || '—'}
        </span>
      ),
    },
    {
      key: 'next',
      header: 'New Value',
      render: (a) => (
        <span className="font-mono text-xs font-medium text-[#17212B]">
          {a.newValue || '—'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity & Audit Trail"
        subtitle="Human-readable operational feed and granular entity change history"
        breadcrumbs={[{ label: 'Activity' }]}
      />

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'log' ? {} : { tab })}
        tabs={[
          { key: 'log', label: 'Activity Log', count: activities.length },
          { key: 'audit', label: 'Audit Trail', count: activities.length },
        ]}
      />

      {activeTab === 'log' ? (
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-6">
          <Timeline items={activities} />
        </div>
      ) : (
        <DataTable
          columns={auditColumns}
          data={activities}
          keyExtractor={(a) => a.id}
        />
      )}
    </div>
  );
};
