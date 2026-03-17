import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#7DD8C0', '#A8D8EA', '#54BD95', '#6B5B95', '#D64045', '#E8A87C', '#41B3A3'];

export default function PieChartWidget({ widget, data }) {
  const chartData = data?.data || [];
  const showLegend = widget.data_settings?.show_legend !== false;

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={0}
            outerRadius={100}
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            labelLine={true}
          >
            {chartData.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e8e8e8',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            formatter={(value, name) => [`${value}`, name]}
          />
          {showLegend && (
            <Legend
              verticalAlign="middle"
              align="right"
              layout="vertical"
              iconType="square"
              iconSize={10}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
