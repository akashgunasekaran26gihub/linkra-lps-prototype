import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BarChart3, Gauge, Search, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  PRODUCTION_TREND_DATA,
  QUALITY_METRICS_TREND,
  WORK_CENTER_EFFICIENCY,
} from '../mock/analytics';
import { useAppState } from '../context/AppStateContext';
import { PageHeader } from '../components/ui/PageHeader';
import { KpiCard } from '../components/ui/KpiCard';
import { Tabs } from '../components/ui/Tabs';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SearchBar } from '../components/ui/FilterBar';
import { StatusBadge } from '../components/ui/StatusBadge';

export const AnalyticsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'production';
  const { products } = useAppState();
  const navigate = useNavigate();
  const [productQuery, setProductQuery] = useState('');

  const maxOutput = Math.max(...PRODUCTION_TREND_DATA.map((d) => d.planned));

  const matchedProducts = products.filter(
    (p) =>
      !productQuery.trim() ||
      p.name.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(productQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manufacturing Analytics"
        subtitle="Production output trends, work center OEE, quality rates, and product-level performance"
        breadcrumbs={[{ label: 'Analytics' }]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Weekly Output"
          value="14,900 KG"
          trend="+5.4%"
          trendTone="positive"
          subtitle="vs prior week"
          icon={BarChart3}
        />
        <KpiCard
          title="Work Center OEE"
          value="86.6%"
          trend="Target: 85%"
          trendTone="positive"
          icon={Gauge}
        />
        <KpiCard
          title="Quality Pass Rate"
          value="97.1%"
          trend="+0.9%"
          trendTone="positive"
          icon={ShieldCheck}
        />
        <KpiCard
          title="Rejection / Rework"
          value="1.6% / 1.3%"
          trend="Improving"
          trendTone="neutral"
          icon={TrendingUp}
        />
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={(tab) => setSearchParams(tab === 'production' ? {} : { tab })}
        tabs={[
          { key: 'production', label: 'Production & Daily Output' },
          { key: 'efficiency', label: 'Work Center Efficiency' },
          { key: 'quality', label: 'Quality, Rejection & Rework' },
          { key: 'product-search', label: 'Product Search' },
        ]}
      />

      {activeTab === 'production' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 lg:col-span-8">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#17212B]">
                  Production Trend & Daily Output (KG)
                </h3>
                <p className="text-xs text-[#667085]">
                  Planned vs Actual output across the last 7 days
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#667085]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#CBD5E1]" /> Planned
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#167C80]" /> Actual
                </span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-3 items-end h-56 pt-4">
              {PRODUCTION_TREND_DATA.map((d) => {
                const plannedH = Math.round((d.planned / maxOutput) * 100);
                const actualH = Math.round((d.actual / maxOutput) * 100);
                return (
                  <div key={d.day} className="flex flex-col items-center h-full justify-end gap-2">
                    <div className="flex items-end gap-1.5 w-full justify-center h-44">
                      <div
                        className="w-4 rounded-t bg-[#E3E8ED]"
                        style={{ height: `${plannedH}%` }}
                        title={`Planned: ${d.planned} KG`}
                      />
                      <div
                        className="w-4 rounded-t bg-[#167C80]"
                        style={{ height: `${actualH}%` }}
                        title={`Actual: ${d.actual} KG`}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#667085]">{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 lg:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#17212B]">Daily Output Breakdown</h3>
            <div className="space-y-3">
              {PRODUCTION_TREND_DATA.slice(0, 5).map((d) => (
                <div key={d.day} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#17212B]">{d.day}</span>
                    <span className="font-mono text-[#667085]">
                      {d.actual} / {d.planned} KG
                    </span>
                  </div>
                  <ProgressBar value={d.actual} max={d.planned} height="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'efficiency' && (
        <div className="rounded-lg border border-[#E3E8ED] bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#17212B]">
            Work Center Efficiency (OEE %)
          </h3>
          <div className="space-y-4">
            {WORK_CENTER_EFFICIENCY.map((w) => (
              <div
                key={w.name}
                className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center border-b border-[#E3E8ED] pb-3 last:border-b-0"
              >
                <div className="sm:col-span-3">
                  <p className="text-sm font-semibold text-[#17212B]">{w.name}</p>
                  <p className="text-xs text-[#667085]">
                    Target: {w.target}% · Downtime: {w.downtimeMins}m
                  </p>
                </div>
                <div className="sm:col-span-9">
                  <ProgressBar
                    value={w.oee}
                    showLabel
                    height="md"
                    color={w.oee >= w.target ? 'teal' : 'warning'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'quality' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {QUALITY_METRICS_TREND.map((q) => (
            <div
              key={q.week}
              className="rounded-lg border border-[#E3E8ED] bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#172B3A]">
                  {q.week}
                </span>
                <span className="text-xs font-semibold text-[#16A34A]">
                  {q.passRate}% Pass
                </span>
              </div>
              <ProgressBar value={q.passRate} color="success" height="sm" />
              <div className="flex justify-between text-xs text-[#667085] pt-1">
                <span>Rejection: {q.rejectionRate}%</span>
                <span>Rework: {q.reworkRate}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'product-search' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SearchBar
              value={productQuery}
              onChange={setProductQuery}
              placeholder="Search product analytics by name or code (e.g., AVS 2.5)..."
              className="max-w-md w-full"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {matchedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/products/${p.id}`)}
                className="cursor-pointer rounded-lg border border-[#E3E8ED] bg-white p-4 hover:border-[#167C80]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#167C80]">
                    {p.code}
                  </span>
                  <StatusBadge status={p.productionStatus} />
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#17212B]">{p.name}</p>
                <p className="mt-1 text-xs text-[#667085]">
                  Avg Yield: 97.4% · Active Jobs: {p.activeJobCards}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
