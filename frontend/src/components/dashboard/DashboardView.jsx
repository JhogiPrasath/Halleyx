import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSettings } from 'react-icons/fi';
import { ordersApi, dashboardApi } from '../../api';
import KpiWidget from '../widgets/renderers/KpiWidget';
import BarChartWidget from '../widgets/renderers/BarChartWidget';
import LineChartWidget from '../widgets/renderers/LineChartWidget';
import AreaChartWidget from '../widgets/renderers/AreaChartWidget';
import PieChartWidget from '../widgets/renderers/PieChartWidget';
import ScatterPlotWidget from '../widgets/renderers/ScatterPlotWidget';
import TableWidget from '../widgets/renderers/TableWidget';
import './DashboardView.css';

const WIDGET_RENDERERS = {
  kpi: KpiWidget,
  bar_chart: BarChartWidget,
  line_chart: LineChartWidget,
  area_chart: AreaChartWidget,
  pie_chart: PieChartWidget,
  scatter_plot: ScatterPlotWidget,
  table: TableWidget,
};

function cleanParams(obj) {
  const cleaned = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== null && value !== undefined && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export default function DashboardView() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [stats, setStats] = useState(null);
  const [widgetData, setWidgetData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const [dashRes, statsRes] = await Promise.all([
        dashboardApi.get(),
        ordersApi.getStats(),
      ]);
      setDashboard(dashRes.data);
      setStats(statsRes.data);

      // Load data for each widget
      const widgets = dashRes.data.widgets || [];
      const dataPromises = widgets.map(async (w) => {
        try {
          const ds = w.data_settings || {};
          const params = cleanParams({
            widget_type: w.widget_type,
            x_axis: ds.x_axis,
            y_axis: ds.y_axis,
            chart_data: ds.chart_data,
            metric: ds.metric,
            aggregation: ds.aggregation,
            columns: Array.isArray(ds.columns) && ds.columns.length > 0 ? ds.columns.join(',') : undefined,
            sort_by: ds.sort_by,
            sort_order: ds.sort_order,
            pagination: ds.pagination,
            apply_filter: ds.apply_filter || false,
            filter_attribute: ds.filter_attribute,
            filter_operator: ds.filter_operator,
            filter_value: ds.filter_value,
            show_data_label: ds.show_data_label,
            show_legend: ds.show_legend,
          });
          const res = await ordersApi.getWidgetData(params);
          return { id: w.widget_id, data: res.data };
        } catch (err) {
          console.error(`Widget ${w.widget_id} data error:`, err);
          return { id: w.widget_id, data: { data: [], value: 0 } };
        }
      });

      const results = await Promise.all(dataPromises);
      const dataMap = {};
      results.forEach((r) => { dataMap[r.id] = r.data; });
      setWidgetData(dataMap);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const hasWidgets = dashboard?.widgets?.length > 0;

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  if (!hasWidgets) {
    return (
      <div className="dashboard-empty">
        <div className="empty-state">
          <FiSettings size={64} />
          <h3>Dashboard Not Configured</h3>
          <p>Configure your dashboard to start viewing analytics</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/customer-orders/configure')}
          >
            <FiSettings size={16} />
            Configure Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-view">
      <div className="dashboard-actions">
        <button
          className="btn btn-outline btn-sm"
          onClick={() => navigate('/customer-orders/configure')}
        >
          <FiSettings size={14} />
          Configure
        </button>
      </div>

      <div className="dashboard-grid">
        {dashboard.widgets.map((widget) => {
          const Renderer = WIDGET_RENDERERS[widget.widget_type];
          if (!Renderer) return null;

          const gridStyle = {
            gridColumn: `span ${Math.min(widget.width, 12)}`,
            gridRow: `span ${Math.min(widget.height, 6)}`,
          };

          return (
            <div key={widget.widget_id} className="dashboard-widget card" style={gridStyle}>
              <Renderer
                widget={widget}
                data={widgetData[widget.widget_id]}
                stats={stats}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
