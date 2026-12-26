import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  Cog,
  Factory,
  FlaskConical,
  MoreVertical,
  Package,
  Plus,
  RefreshCw,
  Scissors,
  Settings2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { WORK_CENTER_STATUSES } from '../mock/analytics';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import {
  CableIllustration,
  DonutGauge,
  ProductionTrendChart,
  SparklineChart,
} from '../components/charts/DashboardCharts';

const TREND_SETS = {
  '7D': [
    { label: 'Mon', planned: 420, produced: 280 },
    { label: 'Tue', planned: 670, produced: 510 },
    { label: 'Wed', planned: 740, produced: 590 },
    { label: 'Thu', planned: 890, produced: 710 },
    { label: 'Fri', planned: 910, produced: 720 },
    { label: 'Sat', planned: 650, produced: 520 },
    { label: 'Sun', planned: 610, produced: 430 },
  ],
  '30D': [
    { label: 'W1', planned: 820, produced: 760 },
    { label: 'W2', planned: 880, produced: 810 },
    { label: 'W3', planned: 940, produced: 870 },
    { label: 'W4', planned: 900, produced: 855 },
  ],
  '90D': [
    { label: 'Oct', planned: 860, produced: 790 },
    { label: 'Nov', planned: 920, produced: 875 },
    { label: 'Dec', planned: 950, produced: 890 },
  ],
};

export const DashboardPage: React.FC = () => {
  const { jobCards, activities, currentRole, currentUser, showToast } =
    useAppState();
  const navigate = useNavigate();

  const [plant, setPlant] = useState('Main Plant');
  const [dateFilter, setDateFilter] = useState('Today');
  const [trendRange, setTrendRange] = useState<'7D' | '30D' | '90D'>('7D');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      showToast('Factory overview refreshed');
    }, 350);
  };

  const firstName =
    currentRole === 'Production Manager'
      ? 'Akash'
      : currentUser.name.split(' ')[0];

  const todaysJobs = jobCards.slice(0, 4);
  const recentActs = activities.slice(0, 3);

  const wcIcon = (name: string) => {
    switch (name) {
      case 'Extrusion':
        return <Cog className="h-5 w-5 text-[#172B3A]" />;
      case 'Drawing':
        return <Settings2 className="h-5 w-5 text-[#172B3A]" />;
      case 'Cutting':
        return <Scissors className="h-5 w-5 text-[#172B3A]" />;
      default:
        return <FlaskConical className="h-5 w-5 text-[#172B3A]" />;
    }
  };

  return (
    <div className="space-y-5">
      {/* Greeting & Controls Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#17212B] sm:text-[22px]">
            Good Morning, {firstName}!
          </h1>
          <p className="mt-0.5 text-xs text-[#667085] sm:text-sm">
            Here&apos;s your factory overview for today, 26 Dec 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center">
            <Factory className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#667085]" />
            <select
              value={plant}
              onChange={(e) => setPlant(e.target.value)}
              className="h-9 rounded-lg border border-[#E3E8ED] bg-white pl-8 pr-3 text-xs font-medium text-[#17212B] shadow-2xs focus:border-[#167C80] focus:outline-none"
            >
              <option value="Main Plant">Main Plant</option>
              <option value="Plant 2 - EV">Plant 2 - EV</option>
            </select>
          </div>

          <div className="relative flex items-center">
            <Calendar className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#667085]" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="h-9 rounded-lg border border-[#E3E8ED] bg-white pl-8 pr-3 text-xs font-medium text-[#17212B] shadow-2xs focus:border-[#167C80] focus:outline-none"
            >
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-4 text-xs font-semibold text-white shadow-xs hover:bg-[#B8141A] transition-colors"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* Role Context Banner when switched away from default */}
      {currentRole !== 'Production Manager' && currentRole !== 'Super Admin' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#167C80]/25 bg-[#167C80]/[0.06] px-4 py-2 text-xs text-[#172B3A]">
          <span>
            <strong>Demo Role Active:</strong> Viewing workspace as{' '}
            <span className="font-semibold text-[#167C80]">{currentRole}</span>.
          </span>
          <span className="font-mono text-[11px] text-[#667085]">
            Tailored sidebar &amp; quick actions
          </span>
        </div>
      )}

      {/* Row 1: 4 KPI Cards with Sparklines */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Active Jobs */}
        <div
          onClick={() => navigate('/production/job-cards')}
          className="cursor-pointer rounded-xl border border-[#E3E8ED] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.03)] hover:border-[#2563EB]/40 transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                <Cog className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085]">Active Jobs</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#17212B]">
                  24
                </p>
              </div>
            </div>
            <SparklineChart
              points={[14, 18, 16, 22, 20, 24]}
              color="#2563EB"
            />
          </div>
          <p className="mt-3 flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
            <span>↑ +8.2%</span>
            <span className="text-[#667085] font-normal">from yesterday</span>
          </p>
        </div>

        {/* Due Today */}
        <div
          onClick={() => navigate('/production/job-cards')}
          className="cursor-pointer rounded-xl border border-[#E3E8ED] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.03)] hover:border-[#D97706]/40 transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D97706]/10 text-[#D97706]">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085]">Due Today</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#17212B]">
                  12
                </p>
              </div>
            </div>
            <SparklineChart
              points={[8, 10, 9, 11, 13, 12]}
              color="#D97706"
            />
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#667085]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#172B3A]" />
            <span>4 completed today</span>
          </p>
        </div>

        {/* QC Pending */}
        <div
          onClick={() => navigate('/quality')}
          className="cursor-pointer rounded-xl border border-[#E3E8ED] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.03)] hover:border-[#7C3AED]/40 transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-[#7C3AED]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085]">QC Pending</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#17212B]">
                  7
                </p>
              </div>
            </div>
            <SparklineChart
              points={[4, 6, 5, 8, 6, 7]}
              color="#7C3AED"
            />
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#7C3AED]">
            <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
            <span>3 high priority</span>
          </p>
        </div>

        {/* Delayed Jobs */}
        <div
          onClick={() => navigate('/production/job-cards?status=Delayed')}
          className="cursor-pointer rounded-xl border border-[#E3E8ED] bg-white p-4 shadow-[0_1px_3px_rgba(16,24,40,0.03)] hover:border-[#DC2626]/40 transition-all"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085]">Delayed Jobs</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#17212B]">
                  3
                </p>
              </div>
            </div>
            <SparklineChart
              points={[2, 4, 3, 5, 4, 3]}
              color="#16A34A"
            />
          </div>
          <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#DC2626]">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Needs attention</span>
          </p>
        </div>
      </div>

      {/* Row 2: Production Progress (5 cols) + Work Center Status (7 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Production Progress */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#172B3A]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Production Progress
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/analytics')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
            >
              View Details <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <DonutGauge
              value={72}
              size={146}
              strokeWidth={14}
              color="#167C80"
              label="72%"
              sublabel="Overall Progress"
            />

            <div className="flex-1 w-full space-y-3.5">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-2 font-medium text-[#17212B]">
                    <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                    Planned Quantity
                  </span>
                  <span className="font-mono font-bold text-[#17212B]">
                    1,000 KG
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E9EEF3] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-2 font-medium text-[#17212B]">
                    <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                    Produced Quantity
                  </span>
                  <span className="font-mono font-bold text-[#17212B]">
                    720 KG
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E9EEF3] overflow-hidden">
                  <div className="h-full w-[72%] rounded-full bg-[#16A34A]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="inline-flex items-center gap-2 font-medium text-[#17212B]">
                    <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                    Rejected Quantity
                  </span>
                  <span className="font-mono font-bold text-[#17212B]">
                    80 KG
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[#E9EEF3] overflow-hidden">
                  <div className="h-full w-[16%] rounded-full bg-[#DC2626]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Work Center Status */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Factory className="h-4 w-4 text-[#172B3A]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Work Center Status
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/production/work-centers')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
            >
              View All <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {WORK_CENTER_STATUSES.map((wc) => {
              const gaugeColor =
                wc.status === 'Idle'
                  ? '#DC2626'
                  : wc.status === 'Completed'
                  ? '#16A34A'
                  : '#167C80';
              const dotColor =
                wc.status === 'Idle'
                  ? 'bg-[#D97706]'
                  : wc.status === 'Completed'
                  ? 'bg-[#16A34A]'
                  : 'bg-[#16A34A]';

              return (
                <div
                  key={wc.name}
                  onClick={() => navigate('/production/work-centers')}
                  className="cursor-pointer flex flex-col items-center rounded-xl border border-[#E3E8ED]/80 bg-[#F6F8FA]/40 p-3 hover:border-[#167C80]/40 hover:bg-white transition-all"
                >
                  <div className="mb-1">{wcIcon(wc.name)}</div>
                  <p className="text-xs font-semibold text-[#17212B] mb-2.5">
                    {wc.name}
                  </p>
                  <DonutGauge
                    value={wc.utilization}
                    size={76}
                    strokeWidth={7}
                    color={gaugeColor}
                  />
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-[#17212B]">
                    <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                    <span>{wc.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Row 3: Today's Job Cards (7 cols) + Production Trend (5 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Today's Job Cards */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-[#172B3A]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Today&apos;s Job Cards
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/production/job-cards')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
            >
              View All <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3E8ED] text-[11px] font-semibold text-[#667085]">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 px-3">Product</th>
                  <th className="py-2.5 px-3">Work Center</th>
                  <th className="py-2.5 px-3 text-right">Quantity</th>
                  <th className="py-2.5 px-3 w-32">Progress</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8ED] text-xs">
                {todaysJobs.map((jc) => (
                  <tr
                    key={jc.id}
                    onClick={() => navigate(`/production/job-cards/${jc.id}`)}
                    className="cursor-pointer hover:bg-[#F6F8FA]/80 transition-colors"
                  >
                    <td className="py-3 pr-3 font-mono font-semibold text-[#172B3A] whitespace-nowrap">
                      {jc.number}
                    </td>
                    <td className="py-3 px-3 font-medium text-[#17212B] whitespace-nowrap">
                      {jc.productName}
                    </td>
                    <td className="py-3 px-3 text-[#667085] whitespace-nowrap">
                      {jc.operation}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-medium whitespace-nowrap">
                      {jc.plannedQty.toLocaleString()} {jc.unit}
                    </td>
                    <td className="py-3 px-3">
                      <ProgressBar
                        value={jc.progress}
                        showLabel
                        height="sm"
                        color={
                          jc.status === 'Delayed'
                            ? 'warning'
                            : jc.status === 'Completed'
                            ? 'success'
                            : 'teal'
                        }
                      />
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <StatusBadge status={jc.status} showDot={false} />
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        aria-label={`View ${jc.number}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/production/job-cards/${jc.id}`);
                        }}
                        className="rounded p-1 text-[#667085] hover:bg-[#E3E8ED]/60 hover:text-[#17212B]"
                      >
                        <MoreVertical className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Production Trend */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-[#172B3A]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Production Trend
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-[#E3E8ED] bg-[#F6F8FA] p-0.5">
              {(['7D', '30D', '90D'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setTrendRange(r)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    trendRange === r
                      ? 'bg-[#D71920] text-white shadow-2xs'
                      : 'text-[#667085] hover:text-[#17212B]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 text-[11px] text-[#667085] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#D71920]" /> Planned
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#167C80]" /> Produced
            </span>
          </div>

          <ProductionTrendChart data={TREND_SETS[trendRange]} />
        </div>
      </div>

      {/* Row 4: Recent Activity (4 cols) + Quick Actions (4 cols) + Linkra Brand Card (4 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Recent Activity */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-4">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#172B3A]" />
              <h2 className="text-sm font-semibold text-[#17212B]">
                Recent Activity
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/activity')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
            >
              View All <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActs.map((act, i) => {
              const dot =
                i === 0
                  ? 'bg-[#16A34A]'
                  : i === 1
                  ? 'bg-[#2563EB]'
                  : 'bg-[#D97706]';
              return (
                <div
                  key={act.id}
                  className="flex items-start justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${dot}`} />
                    <span className="text-[#17212B] truncate">{act.summary}</span>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#667085]">
                    {act.timestamp}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-xl border border-[#E3E8ED] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-4">
          <div className="flex items-center gap-2 mb-3.5">
            <Zap className="h-4 w-4 text-[#172B3A]" />
            <h2 className="text-sm font-semibold text-[#17212B]">
              Quick Actions
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate('/production/job-cards/create')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#D71920] px-3.5 text-xs font-semibold text-white hover:bg-[#B8141A] shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Create Job Card
            </button>
            <button
              type="button"
              onClick={() => navigate('/analytics')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <BarChart3 className="h-3.5 w-3.5 text-[#667085]" />
              View Reports
            </button>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <Package className="h-3.5 w-3.5 text-[#667085]" />
              Manage Products
            </button>
            <button
              type="button"
              onClick={() => navigate('/quality')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E3E8ED] bg-white px-3 text-xs font-medium text-[#17212B] hover:bg-[#F6F8FA]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#667085]" />
              Check QC
            </button>
          </div>
        </div>

        {/* Linkra Wires & Cables Brand Card */}
        <div className="rounded-xl border border-[#E3E8ED] bg-gradient-to-br from-white to-[#F6F8FA] p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-4 flex items-center justify-between gap-3 overflow-hidden">
          <div>
            <p className="text-xs font-semibold text-[#D71920]">
              Linkra Wires &amp; Cables
            </p>
            <h3 className="mt-1 text-sm font-bold leading-snug text-[#17212B]">
              Powering Connections
              <br />
              Building a Better Tomorrow
            </h3>
          </div>
          <CableIllustration />
        </div>
      </div>
    </div>
  );
};
