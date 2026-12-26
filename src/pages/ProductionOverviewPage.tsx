import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Cpu, Factory, Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { WORK_CENTER_STATUSES } from '../mock/analytics';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ProgressBar } from '../components/ui/ProgressBar';

export const ProductionOverviewPage: React.FC<{ mode?: 'overview' | 'work-centers' }> = ({
  mode = 'overview',
}) => {
  const { jobCards } = useAppState();
  const navigate = useNavigate();

  const isWorkCenters = mode === 'work-centers';

  return (
    <div className="space-y-6">
      <PageHeader
        title={isWorkCenters ? 'Work Centers' : 'Production Overview'}
        subtitle={
          isWorkCenters
            ? 'Machine capacity, active lines, and real-time shop-floor utilization'
            : 'End-to-end production summary across orders, work centers, and active job cards'
        }
        breadcrumbs={[
          { label: 'Production' },
          { label: isWorkCenters ? 'Work Centers' : 'Production Overview' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => navigate('/production/job-cards/create')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Create Job Card
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORK_CENTER_STATUSES.map((wc) => {
          const activeJobs = jobCards.filter((j) => j.workCenter === wc.name);
          return (
            <div
              key={wc.name}
              className="rounded-lg border border-[#E3E8ED] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6F8FA] text-[#172B3A] border border-[#E3E8ED]">
                      {isWorkCenters ? (
                        <Cpu className="h-4 w-4" />
                      ) : (
                        <Factory className="h-4 w-4" />
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-[#17212B]">
                      {wc.name}
                    </h3>
                  </div>
                  <StatusBadge status={wc.status} />
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#667085]">Utilization</span>
                    <span className="font-mono text-lg font-bold text-[#172B3A]">
                      {wc.utilization}%
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <ProgressBar
                      value={wc.utilization}
                      height="md"
                      color={
                        wc.status === 'Completed'
                          ? 'success'
                          : wc.status === 'Idle'
                          ? 'warning'
                          : 'teal'
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-[#E3E8ED] pt-3 text-xs text-[#667085] space-y-1">
                <div className="flex justify-between">
                  <span>Primary Machine</span>
                  <span className="font-mono font-medium text-[#17212B]">
                    {wc.activeMachine}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Active Job Cards</span>
                  <span className="font-semibold text-[#167C80]">
                    {activeJobs.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Operator</span>
                  <span className="text-[#17212B]">{wc.operator}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Jobs by Work Center */}
      <div className="rounded-lg border border-[#E3E8ED] bg-white p-5">
        <h2 className="text-base font-semibold text-[#17212B] mb-4">
          Active Job Cards by Work Center
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {jobCards.slice(0, 6).map((jc) => (
            <div
              key={jc.id}
              onClick={() => navigate(`/production/job-cards/${jc.id}`)}
              className="cursor-pointer rounded-lg border border-[#E3E8ED] p-3.5 hover:border-[#167C80]/50 hover:bg-[#F6F8FA]/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#172B3A]">
                  {jc.number}
                </span>
                <StatusBadge status={jc.status} />
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#17212B]">
                {jc.productName}
              </p>
              <p className="text-xs text-[#667085]">
                {jc.workCenter} · {jc.machine} · Op: {jc.operator}
              </p>
              <div className="mt-2.5">
                <ProgressBar value={jc.progress} showLabel height="sm" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
