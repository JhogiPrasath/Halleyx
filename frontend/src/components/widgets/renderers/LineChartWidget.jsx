import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';

export default function LineChartWidget({ widget, data }) {
  const chartData = data?.data || [];
  const showLabel = widget.data_settings?.show_data_label || false;

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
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
          <Line
            type="monotone"
            dataKey="value"
            stroke="#54BD95"
            strokeWidth={2}
            dot={{ fill: '#54BD95', r: 4 }}
            activeDot={{ r: 6 }}
          >
            {showLabel && <LabelList dataKey="value" position="top" fontSize={11} />}
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
