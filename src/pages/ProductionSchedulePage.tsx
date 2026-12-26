import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { WorkCenterName } from '../types/lps';

const WORK_CENTERS: WorkCenterName[] = [
  'Extrusion',
  'Drawing',
  'Cutting',
  'Testing',
  'Packaging',
];
const TIME_SLOTS = ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM'];

export const ProductionSchedulePage: React.FC = () => {
  const { jobCards } = useAppState();
  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Production Schedule"
        subtitle="Visual timeline of Job Cards scheduled across work centers today"
        breadcrumbs={[
          { label: 'Production', to: '/production/overview' },
          { label: 'Schedule' },
        ]}
        actions={
          <button
            type="button"
            onClick={() => navigate('/production/job-cards/create')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white hover:bg-[#B8141A]"
          >
            <Plus className="h-4 w-4" />
            Schedule Job Card
          </button>
        }
      />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#E3E8ED] bg-white px-4 py-2.5 text-xs text-[#667085]">
        <span className="font-semibold text-[#17212B]">Legend:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#167C80]" /> In Progress / Scheduled
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#D97706]" /> QC Pending / Rework
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#DC2626]" /> Delayed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#16A34A]" /> Completed
        </span>
      </div>

      {/* Gantt Chart */}
      <div className="overflow-x-auto rounded-lg border border-[#E3E8ED] bg-white">
        <div className="min-w-[840px]">
          <div className="grid grid-cols-7 border-b border-[#E3E8ED] bg-[#F6F8FA]">
            <div className="border-r border-[#E3E8ED] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#667085]">
              Work Center
            </div>
            {TIME_SLOTS.map((slot) => (
              <div
                key={slot}
                className="border-r border-[#E3E8ED] last:border-r-0 px-3 py-3 text-center text-xs font-semibold text-[#667085]"
              >
                {slot}
              </div>
            ))}
          </div>

          {WORK_CENTERS.map((wc) => {
            const rowJobs = jobCards.filter((j) => j.workCenter === wc);
            return (
              <div
                key={wc}
                className="grid grid-cols-7 border-b border-[#E3E8ED] last:border-b-0 min-h-[78px]"
              >
                <div className="flex flex-col justify-center border-r border-[#E3E8ED] bg-[#F6F8FA]/50 px-4 py-3">
                  <span className="text-sm font-semibold text-[#172B3A]">
                    {wc}
                  </span>
                  <span className="text-[11px] text-[#667085]">
                    {rowJobs.length} scheduled
                  </span>
                </div>
                <div className="col-span-6 relative flex items-center px-2 py-2 bg-[linear-gradient(to_right,#E3E8ED_1px,transparent_1px)] bg-[size:16.666%_100%]">
                  {rowJobs.map((jc, idx) => {
                    const leftPct = Math.min(
                      78,
                      Math.max(1, ((jc.startTimeHour - 8) / 10) * 100)
                    );
                    const widthPct = Math.min(
                      100 - leftPct,
                      Math.max(16, (jc.durationHours / 10) * 100)
                    );
                    const colorClass =
                      jc.status === 'Delayed'
                        ? 'bg-[#DC2626]'
                        : jc.status === 'QC Pending' || jc.status === 'Rework'
                        ? 'bg-[#D97706]'
                        : jc.status === 'Completed'
                        ? 'bg-[#16A34A]'
                        : 'bg-[#167C80]';
                    return (
                      <button
                        key={jc.id}
                        type="button"
                        onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                        style={{
                          left: `${leftPct}%`,
                          width: `${widthPct}%`,
                          top: idx % 2 === 0 ? '12px' : '40px',
                        }}
                        className={`absolute flex items-center justify-between rounded-md px-2.5 py-1 text-left text-xs font-medium text-white shadow-xs hover:opacity-95 transition-opacity ${colorClass}`}
                      >
                        <span className="truncate font-mono font-semibold">
                          {jc.number} · {jc.productName}
                        </span>
                        <span className="ml-2 shrink-0 text-[10px] opacity-90">
                          {jc.operator}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
