import React, { useId } from 'react';

interface SparklineProps {
  points: number[];
  color: string;
}

export const SparklineChart: React.FC<SparklineProps> = ({ points, color }) => {
  const gradId = useId();
  const w = 96;
  const h = 40;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((val, i) => {
    const x = (i / (points.length - 1)) * (w - 4) + 2;
    const y = h - 4 - ((val - min) / range) * (h - 10);
    return { x, y };
  });

  // Smooth cubic bezier path
  const linePath = coords.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = coords[idx - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${h} L ${coords[0].x} ${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface DonutGaugeProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}

export const DonutGauge: React.FC<DonutGaugeProps> = ({
  value,
  size = 148,
  strokeWidth = 14,
  color = '#167C80',
  trackColor = '#E9EEF3',
  label,
  sublabel,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className={`font-bold tracking-tight text-[#17212B] ${
            size >= 120 ? 'text-3xl' : 'text-sm'
          }`}
        >
          {label ?? `${clamped}%`}
        </span>
        {sublabel && (
          <span className="mt-0.5 text-[11px] font-medium text-[#667085] leading-tight">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};

interface TrendPoint {
  label: string;
  planned: number;
  produced: number;
}

export const ProductionTrendChart: React.FC<{ data: TrendPoint[] }> = ({
  data,
}) => {
  const areaId = useId();
  const w = 480;
  const h = 175;
  const padL = 36;
  const padR = 14;
  const padT = 12;
  const padB = 26;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const maxVal = 1000;

  const getX = (i: number) =>
    padL + (i / Math.max(1, data.length - 1)) * chartW;
  const getY = (val: number) =>
    padT + chartH - (Math.min(maxVal, val) / maxVal) * chartH;

  const plannedLine = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.planned)}`)
    .join(' ');
  const producedLine = data
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(d.produced)}`)
    .join(' ');
  const producedArea = `${producedLine} L ${getX(data.length - 1)} ${
    padT + chartH
  } L ${getX(0)} ${padT + chartH} Z`;

  const yTicks = [0, 250, 500, 750, 1000];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#167C80" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#167C80" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Horizontal Gridlines & Y Labels */}
      {yTicks.map((tick) => {
        const y = getY(tick);
        return (
          <g key={tick}>
            <line
              x1={padL}
              y1={y}
              x2={w - padR}
              y2={y}
              stroke="#E3E8ED"
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={y + 3.5}
              textAnchor="end"
              fontSize="10"
              fill="#667085"
            >
              {tick.toLocaleString()}
            </text>
          </g>
        );
      })}

      {/* Produced Area */}
      <path d={producedArea} fill={`url(#${areaId})`} />

      {/* Planned Line */}
      <path
        d={plannedLine}
        fill="none"
        stroke="#D71920"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Produced Line */}
      <path
        d={producedLine}
        fill="none"
        stroke="#167C80"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Data Dots & X Labels */}
      {data.map((d, i) => {
        const x = getX(i);
        return (
          <g key={d.label}>
            <circle
              cx={x}
              cy={getY(d.planned)}
              r="3"
              fill="#D71920"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <circle
              cx={x}
              cy={getY(d.produced)}
              r="3"
              fill="#167C80"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <text
              x={x}
              y={h - 6}
              textAnchor="middle"
              fontSize="10"
              fill="#667085"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const CableIllustration: React.FC = () => (
  <svg viewBox="0 0 130 96" className="h-24 w-32 shrink-0" fill="none">
    {/* Red Cable */}
    <path d="M22 86 L95 16" stroke="#D71920" strokeWidth="14" strokeLinecap="round" />
    <path d="M22 86 L95 16" stroke="#F87171" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    {/* Copper Core */}
    <circle cx="98" cy="13" r="4.5" fill="#D97706" />
    {/* Navy/Teal Cable */}
    <path d="M44 92 L112 28" stroke="#167C80" strokeWidth="12" strokeLinecap="round" />
    <circle cx="115" cy="25" r="3.8" fill="#F59E0B" />
    {/* Amber Cable */}
    <path d="M68 94 L122 44" stroke="#D97706" strokeWidth="11" strokeLinecap="round" />
    <circle cx="124" cy="42" r="3.5" fill="#FCD34D" />
  </svg>
);
