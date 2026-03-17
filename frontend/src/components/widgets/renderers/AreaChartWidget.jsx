import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

export default function AreaChartWidget({ widget, data }) {
  const chartData = data?.data || [];
  const showLabel = widget.data_settings?.show_data_label || false;

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#54BD95" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#54BD95" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e8e8e8',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#54BD95"
            strokeWidth={2}
            fill="url(#areaGradient)"
          >
            {showLabel && <LabelList dataKey="value" position="top" fontSize={11} />}
          </Area>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
