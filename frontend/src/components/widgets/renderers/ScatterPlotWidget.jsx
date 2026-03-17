import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ScatterPlotWidget({ widget, data }) {
  const chartData = data?.data || [];

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <ScatterChart margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="x"
            name={widget.data_settings?.x_axis || 'X Axis'}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            dataKey="y"
            name={widget.data_settings?.y_axis || 'Y Axis'}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e8e8e8',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            cursor={{ strokeDasharray: '3 3' }}
          />
          <Scatter data={chartData} fill="#54BD95" fillOpacity={0.7} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
