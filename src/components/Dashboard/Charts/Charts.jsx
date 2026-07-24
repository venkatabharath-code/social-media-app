import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  CHART_DAYS,
  CHART_PIE_COLORS,
  CHART_STACKED_COLORS,
} from "../../../data/dashboardUiData";
import "./Charts.css";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip-box">
      <div className="custom-tooltip-label">{label}</div>
      {payload.map((p) => (
        <div
          key={p.name}
        >{`${p.name}: ${typeof p.value === "number" ? p.value.toLocaleString() : p.value}`}</div>
      ))}
    </div>
  );
};

const renderCustomPieLabel = (props) => {
  const { cy, x, y, textAnchor, value, fill } = props;
  const isBottom = value === 97.4 || (cy && y > cy + 15);
  return (
    <text
      x={x}
      y={y}
      dy={isBottom ? 14 : cy && y < cy - 15 ? -4 : 2}
      fill={fill}
      textAnchor={textAnchor}
      fontSize={12}
      fontWeight={500}
    >
      {`${value}%`}
    </text>
  );
};

const xAxisProps = {
  dataKey: "day",
  axisLine: false,
  tickLine: false,
  tick: { fill: "var(--color-text-muted)", fontSize: 12 },
  dy: 10,
};

const yAxisProps = {
  width: 65,
  axisLine: false,
  tickLine: false,
  tick: { fill: "var(--color-text-muted)", fontSize: 12 },
  tickFormatter: (val) => val.toLocaleString(),
  domain: ["dataMin", "dataMax"],
};

const Charts = ({
  data,
  label,
  chartType = "area",
  chartSeries: seriesKeys,
}) => {
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return <div className="chart-empty">No chart data available.</div>;
  }

  if (chartType === "pie") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="45%"
            outerRadius="65%"
            label={renderCustomPieLabel}
            labelLine
            isAnimationActive
            animationDuration={800}
          >
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={CHART_PIE_COLORS[index % CHART_PIE_COLORS.length]}
              />
            ))}
          </Pie>
          <Legend />
          <RechartsTooltip formatter={(val) => `${val}%`} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "funnel") {
    const max = Math.max(...data.map((d) => d.value), 1);
    const height = 260;
    const stageH = Math.max(32, (height - (data.length - 1) * 4) / data.length);
    return (
      <div
        className="chart-funnel-wrap d-flex flex-column align-items-center justify-content-center"
        style={{ height }}
      >
        {data.map((d, i) => {
          const ratio = d.value / max;
          const w = `${ratio * 100}%`;
          return (
            <div
              key={d.name}
              className="funnel-stage d-flex align-items-center justify-content-center"
              style={{
                height: stageH,
                marginBottom: i < data.length - 1 ? 4 : 0,
              }}
            >
              <div
                className="funnel-bar d-flex align-items-center justify-content-center"
                style={{
                  width: w,
                  background: CHART_PIE_COLORS[i % CHART_PIE_COLORS.length],
                }}
              >
                <span className="funnel-label">{d.name}</span>
              </div>
              <span className="funnel-value">{d.value.toLocaleString()}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (chartType === "stacked-bar") {
    const keys = seriesKeys ?? [];
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-divider)" />
          <XAxis {...xAxisProps} />
          <YAxis {...yAxisProps} />
          <RechartsTooltip content={<CustomTooltip />} />
          <Legend />
          {keys.map((key, i) => (
            <Bar
              key={key}
              dataKey={key}
              stackId="stack"
              fill={CHART_STACKED_COLORS[i % CHART_STACKED_COLORS.length]}
              radius={i === keys.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              isAnimationActive
              animationDuration={800}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  }

  const chartData =
    Array.isArray(data) && typeof data[0] === "number"
      ? data.map((val, i) => ({ day: CHART_DAYS[i], value: val }))
      : data;

  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-divider)" />
          <XAxis {...xAxisProps} />
          <YAxis {...yAxisProps} />
          <RechartsTooltip content={<CustomTooltip />} />
          <Bar
            dataKey="value"
            name={label}
            fill="var(--color-primary)"
            radius={[4, 4, 0, 0]}
            isAnimationActive
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-divider)" />
          <XAxis {...xAxisProps} />
          <YAxis {...yAxisProps} />
          <RechartsTooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="value"
            name={label}
            stroke="var(--color-primary)"
            strokeWidth={2.5}
            dot={{
              r: 3.5,
              fill: "var(--color-primary)",
              stroke: "#fff",
              strokeWidth: 1.5,
            }}
            activeDot={{
              r: 6,
              fill: "var(--color-primary)",
              stroke: "var(--color-surface)",
              strokeWidth: 2,
            }}
            isAnimationActive
            animationDuration={800}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={chartData}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-primary)"
              stopOpacity={0.3}
            />
            <stop
              offset="95%"
              stopColor="var(--color-primary)"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--color-divider)" />
        <XAxis {...xAxisProps} />
        <YAxis {...yAxisProps} />
        <RechartsTooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          name={label}
          stroke="var(--color-primary)"
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#colorValue)"
          dot={{
            r: 3.5,
            fill: "var(--color-primary)",
            stroke: "#fff",
            strokeWidth: 1.5,
          }}
          activeDot={{
            r: 6,
            fill: "var(--color-primary)",
            stroke: "var(--color-surface)",
            strokeWidth: 2,
          }}
          isAnimationActive
          animationDuration={800}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default Charts;
