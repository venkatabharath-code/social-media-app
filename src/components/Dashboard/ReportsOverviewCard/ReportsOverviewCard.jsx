import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { REPORTS_DATA } from '../../../data/dashboardUiData';
import './ReportsOverviewCard.css';

const total = REPORTS_DATA.reduce((s, d) => s + d.value, 0);

const CustomLabel = ({ cx, cy }) => (
  <>
    <text x={cx} y={cy - 6} textAnchor="middle" dominantBaseline="middle"
      style={{ fontSize: 28, fontWeight: 700, fill: 'var(--color-text)', fontVariantNumeric: 'tabular-nums' }}>
      {total}
    </text>
    <text x={cx} y={cy + 20} textAnchor="middle" dominantBaseline="middle"
      style={{ fontSize: 11, fill: 'var(--color-text-muted)' }}>
      Total
    </text>
  </>
);

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="ro-tooltip">
      <span style={{ color: d.color, fontWeight: 600 }}>{d.name}</span>: {d.value} ({d.pct})
    </div>
  );
};

const ReportsOverviewCard = () => {
  const navigate = useNavigate();

  return (
    <div className="card ro-card">
      <div className="ro-header">
        <h3 className="ro-title">Reports Overview</h3>
      </div>

      <div className="ro-body d-flex flex-column align-items-center">
        <div className="ro-chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={REPORTS_DATA}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius="55%"
                outerRadius="80%"
                paddingAngle={3}
                isAnimationActive
                animationDuration={700}
                label={<CustomLabel />}
                labelLine={false}
              >
                {REPORTS_DATA.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="ro-legend d-flex flex-column">
          {REPORTS_DATA.map(d => (
            <li key={d.name} className="ro-legend-item d-flex align-items-center">
              <span className="ro-dot" style={{ background: d.color }} />
              <span className="ro-legend-name">{d.name}</span>
              <span className="ro-legend-count">{d.value}</span>
              <span className="ro-legend-pct">({d.pct})</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ro-footer">
        <button className="ro-view-btn" onClick={() => navigate('/dashboard/reports-resolved')}>View details</button>
      </div>
    </div>
  );
};

export default ReportsOverviewCard;
