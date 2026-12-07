export const COLORS = {
  primary: '#ff6b00',
  muted: '#94a3b8',
  danger: '#dc2626',
  warning: '#d97706',
  success: '#059669',
  navy: '#1a2a4a',
};

const toFa = (n) => n.toLocaleString('fa-IR');

export default function BarChart({ rows }) {
  return (
    <div className="bar-chart">
      {rows.map(({ label, value, color }) => (
        <div className="bar-row" key={label}>
          <div className="bar-label">{label}</div>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${value}%`, background: COLORS[color] ?? color }}
            >
              {toFa(value)}٪
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
