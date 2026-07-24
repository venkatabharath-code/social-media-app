import { FILTER_DEFS } from "../../../data/dashboardUiData";
import "./DashboardFilters.css";

const DashboardFilters = ({ filters, values, onChange }) => {
  const handleChange = (key, value) => {
    onChange({ ...values, [key]: value });
  };

  return (
    <div className="dashboard-filters">
      {filters.map((key) => {
        const def = FILTER_DEFS[key];
        if (!def) return null;
        return (
          <div key={key} className="filter-group">
            <label className="filter-label" htmlFor={`filter-${key}`}>
              {def.label}
            </label>
            <select
              id={`filter-${key}`}
              className="filter-select"
              value={values[key] ?? "All"}
              onChange={(e) => handleChange(key, e.target.value)}
            >
              {def.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardFilters;
