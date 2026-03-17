import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const COLORS = ['#54BD95', '#4ABDAC', '#45B7A0', '#3FAF94', '#3AA789', '#349F7D', '#2F9772'];

export default function BarChartWidget({ widget, data }) {
  const chartData = data?.data || [];
  const showLabel = widget.data_settings?.show_data_label || false;

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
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
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {chartData.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
            {showLabel && <LabelList dataKey="value" position="top" fontSize={11} />}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
