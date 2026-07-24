import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import {
  USER_GROWTH_DATA,
  USER_GROWTH_PERIODS,
  USER_GROWTH_FILTERS,
} from "../../../data/dashboardUiData";
import "./UserGrowthCard.css";

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="ug-tooltip">
      <div className="ug-tooltip-label">{label}</div>
      <div className="ug-tooltip-val">
        Total Users: <strong>{payload[0].value.toLocaleString()}</strong>
      </div>
    </div>
  );
};

const UserGrowthCard = () => {
  const [period, setPeriod] = useState("7 Days");
  const [periodOpen, setPeriodOpen] = useState(false);
  const [filters, setFilters] = useState({
    Platform: "All",
    Region: "All",
    "User Segment": "All",
  });
  const [openFilter, setOpenFilter] = useState(null);
  const switchFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setOpenFilter(null);
  };

  const switchPeriod = (p) => {
    setPeriod(p);
    setPeriodOpen(false);
  };

  const data = USER_GROWTH_DATA[period];

  const getCleanDomain = (dList) => {
    const vals = dList.map((d) => d.value);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min;
    const pad = range * 0.12;
    const step = range > 35000 ? 10000 : 5000;
    const low = Math.floor((min - pad) / step) * step;
    const high = Math.ceil((max + pad) / step) * step;
    return [Math.max(0, low), high];
  };

  const domain = getCleanDomain(data);

  return (
    <div className="card ug-card">
      <div className="ug-header d-flex justify-content-between align-items-start">
        <div>
          <h3 className="ug-title">User Growth Overview</h3>
          <p className="ug-sub">Total users over time</p>
        </div>
        <div className="ug-dropdown-wrap">
          <button
            className="ug-period-btn d-flex align-items-center"
            onClick={() => setPeriodOpen((o) => !o)}
          >
            {period}
            <ChevronDown className="ug-chevron" />
          </button>
          {periodOpen && (
            <ul className="ug-dropdown-list">
              {USER_GROWTH_PERIODS.map((p) => (
                <li key={p}>
                  <button
                    className={`ug-dropdown-item ${p === period ? "active" : ""}`}
                    onClick={() => switchPeriod(p)}
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="ug-chart-wrap position-relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 15, right: 15, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="ugGrad" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-primary)"
                  stopOpacity={0.25}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-primary)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--color-divider)" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-text-muted)", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              width={50}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-text-muted)", fontSize: 12 }}
              tickFormatter={(v) =>
                v >= 1000 ? `${Math.round(v / 1000)}k` : v
              }
              domain={domain}
            />
            <RechartsTooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-primary)"
              strokeWidth={2.5}
              fill="url(#ugGrad)"
              dot={{
                r: 3.5,
                fill: "var(--color-primary)",
                stroke: "var(--color-surface)",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: "var(--color-primary)",
                stroke: "var(--color-surface)",
                strokeWidth: 2,
              }}
              isAnimationActive={true}
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="ug-filters d-flex flex-wrap gap-3">
        {USER_GROWTH_FILTERS.map((f) => (
          <div
            key={f.label}
            className="ug-filter-wrap d-flex align-items-center"
          >
            <span className="ug-filter-label">{f.label}</span>
            <button
              className="ug-filter-btn d-flex align-items-center"
              onClick={() =>
                setOpenFilter(openFilter === f.label ? null : f.label)
              }
            >
              {filters[f.label]}
              <ChevronDown className="ug-chevron-sm" />
            </button>
            {openFilter === f.label && (
              <ul className="ug-filter-dropdown">
                {f.options.map((opt) => (
                  <li key={opt}>
                    <button
                      className={`ug-dropdown-item ${filters[f.label] === opt ? "active" : ""}`}
                      onClick={() => switchFilter(f.label, opt)}
                    >
                      {opt}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserGrowthCard;
