import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiSettings, FiTrash2, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { dashboardApi, ordersApi } from '../../api';
import WidgetLibrary from './WidgetLibrary';
import WidgetConfigPanel from './WidgetConfigPanel';
import KpiWidget from '../widgets/renderers/KpiWidget';
import BarChartWidget from '../widgets/renderers/BarChartWidget';
import LineChartWidget from '../widgets/renderers/LineChartWidget';
import AreaChartWidget from '../widgets/renderers/AreaChartWidget';
import PieChartWidget from '../widgets/renderers/PieChartWidget';
import ScatterPlotWidget from '../widgets/renderers/ScatterPlotWidget';
import TableWidget from '../widgets/renderers/TableWidget';
import './ConfigureDashboard.css';

const generateId = () => `w_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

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

export default function ConfigureDashboard() {
  const navigate = useNavigate();
  const [showDataFor, setShowDataFor] = useState('All time');
  const [widgets, setWidgets] = useState([]);
  const [configWidget, setConfigWidget] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [widgetData, setWidgetData] = useState({});
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadDashboard();
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await ordersApi.getStats();
      setStats(res.data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const loadDashboard = async () => {
    try {
      const res = await dashboardApi.get();
      if (res.data) {
        setShowDataFor(res.data.show_data_for || 'All time');
        setWidgets(res.data.widgets || []);
        // Load preview data for existing widgets
        if (res.data.widgets?.length > 0) {
          loadWidgetPreviewData(res.data.widgets);
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard config:', err);
    } finally {
      setInitialLoaded(true);
    }
  };

  const loadWidgetPreviewData = async (widgetList) => {
    const dataPromises = widgetList.map(async (w) => {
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
        });
        const res = await ordersApi.getWidgetData(params);
        return { id: w.widget_id, data: res.data };
      } catch {
        return { id: w.widget_id, data: { data: [], value: 0 } };
      }
    });

    const results = await Promise.all(dataPromises);
    const dataMap = { ...widgetData };
    results.forEach((r) => { dataMap[r.id] = r.data; });
    setWidgetData(dataMap);
  };

  // Reload preview for a single widget after config change
  const loadSingleWidgetData = async (widget) => {
    try {
      const ds = widget.data_settings || {};
      const params = cleanParams({
        widget_type: widget.widget_type,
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
      });
      const res = await ordersApi.getWidgetData(params);
      setWidgetData((prev) => ({ ...prev, [widget.widget_id]: res.data }));
    } catch {
      setWidgetData((prev) => ({ ...prev, [widget.widget_id]: { data: [], value: 0 } }));
    }
  };

  const handleDrop = useCallback((widgetType) => {
    const newWidget = {
      widget_id: generateId(),
      widget_title: 'Untitled',
      widget_type: widgetType,
      description: '',
      width: 4,
      height: widgetType === 'kpi' ? 2 : 4,
      x: 0,
      y: widgets.length * 4,
      data_settings: {
        x_axis: null,
        y_axis: null,
        show_data_label: false,
        chart_data: null,
        show_legend: true,
        metric: null,
        aggregation: 'Count',
        data_format: 'Number',
        decimal_precision: 0,
        columns: [],
        sort_by: null,
        sort_order: 'Ascending',
        pagination: 5,
        apply_filter: false,
        filter_attribute: null,
        filter_operator: null,
        filter_value: null,
      },
      style_settings: {
        font_size: 14,
        header_background: '#D8D8D8',
      },
    };

    setWidgets((prev) => [...prev, newWidget]);
    setHasChanges(true);
    setConfigWidget(newWidget);
    // Load preview data immediately
    loadSingleWidgetData(newWidget);
    toast.success('Widget added! Configure it now.', { icon: '✅' });
  }, [widgets]);

  const handleUpdateWidget = (updatedWidget) => {
    setWidgets((prev) =>
      prev.map((w) => (w.widget_id === updatedWidget.widget_id ? updatedWidget : w))
    );
    setHasChanges(true);
  };

  const handleDeleteWidget = (widgetId) => {
    setWidgets((prev) => prev.filter((w) => w.widget_id !== widgetId));
    setHasChanges(true);
    if (configWidget?.widget_id === widgetId) {
      setConfigWidget(null);
    }
    toast.success('Done! Your widget has been removed', { icon: '✅' });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await dashboardApi.save({
        show_data_for: showDataFor,
        widgets: widgets,
      });
      setHasChanges(false);
      toast.success('All set! Your changes have been saved successfully!', { icon: '✅' });
    } catch (err) {
      toast.error('Failed to save dashboard');
    } finally {
      setSaving(false);
    }
  };

  const handleBack = () => {
    if (hasChanges) {
      setShowUnsavedDialog(true);
    } else {
      navigate('/customer-orders');
    }
  };

  const handleAddConfig = (updatedWidget) => {
    handleUpdateWidget(updatedWidget);
    setConfigWidget(null);
    // Reload preview data with new config
    loadSingleWidgetData(updatedWidget);
    toast.success('Your new widget has been added successfully!', { icon: '✅' });
  };

  return (
    <div className="configure-dashboard">
      {/* Header */}
      <div className="config-header">
        <button className="back-btn" onClick={handleBack}>
          <FiArrowLeft size={20} />
        </button>
        <div>
          <h1>Configure dashboard</h1>
          <p>Configure your dashboard to start viewing analytics</p>
        </div>
      </div>

      <div className="config-layout">
        {/* Sidebar */}
        <div className="config-sidebar">
          <div className="form-group">
            <label className="form-label" style={{ fontWeight: 600 }}>Show data for</label>
            <select
              className="form-select"
              value={showDataFor}
              onChange={(e) => { setShowDataFor(e.target.value); setHasChanges(true); }}
            >
              <option value="All time">All time</option>
              <option value="Last 30 days">Last 30 days</option>
              <option value="Last 90 days">Last 90 days</option>
            </select>
          </div>

          <div className="widget-library-section">
            <h3 className="sidebar-label">Widget library</h3>
            <p className="sidebar-hint">Drag and drop your canvas</p>
            <WidgetLibrary onAdd={handleDrop} />
          </div>
        </div>

        {/* Canvas */}
        <div className="config-canvas">
          {widgets.length === 0 ? (
            <div className="canvas-empty">
              <div className="grid-placeholder">
                {Array.from({ length: 96 }).map((_, i) => (
                  <div key={i} className="grid-cell" />
                ))}
              </div>
            </div>
          ) : (
            <div className="canvas-grid">
              {widgets.map((widget) => {
                const Renderer = WIDGET_RENDERERS[widget.widget_type];
                return (
                  <div
                    key={widget.widget_id}
                    className={`canvas-widget ${configWidget?.widget_id === widget.widget_id ? 'selected' : ''}`}
                    style={{
                      gridColumn: `span ${Math.min(widget.width, 8)}`,
                      gridRow: `span ${Math.min(widget.height, 4)}`,
                    }}
                  >
                    <div className="widget-actions">
                      <button
                        className="widget-action-btn"
                        onClick={() => setConfigWidget(widget)}
                        title="Configure"
                      >
                        <FiSettings size={14} />
                      </button>
                      <button
                        className="widget-action-btn danger"
                        onClick={() => handleDeleteWidget(widget.widget_id)}
                        title="Delete"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    {/* Live Chart Preview */}
                    <div className="widget-preview-content">
                      {Renderer ? (
                        <Renderer
                          widget={widget}
                          data={widgetData[widget.widget_id] || { data: [], value: 0 }}
                          stats={stats}
                        />
                      ) : (
                        <div className="widget-preview-label">
                          <span className="widget-type-tag">{widget.widget_type.replace('_', ' ')}</span>
                          <span className="widget-title">{widget.widget_title}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {/* Empty cells to fill grid */}
              {Array.from({ length: Math.max(0, 48 - widgets.length * 4) }).map((_, i) => (
                <div key={`empty-${i}`} className="grid-cell" />
              ))}
            </div>
          )}
        </div>

        {/* Config Panel */}
        {configWidget && (
          <WidgetConfigPanel
            widget={configWidget}
            onUpdate={handleUpdateWidget}
            onAdd={handleAddConfig}
            onClose={() => setConfigWidget(null)}
          />
        )}
      </div>

      {/* Footer */}
      <div className="config-footer">
        <button className="btn btn-outline" onClick={handleBack}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {/* Unsaved Changes Dialog */}
      {showUnsavedDialog && (
        <div className="modal-overlay" onClick={() => setShowUnsavedDialog(false)}>
          <div className="modal-content" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Unsaved changes</h2>
              <button className="modal-close" onClick={() => setShowUnsavedDialog(false)}>
                <FiX size={20} />
              </button>
            </div>
            <div className="modal-body confirm-dialog">
              <p>Do you want to save your changes before navigating away?</p>
              <div className="confirm-actions">
                <button className="btn btn-outline" onClick={() => navigate('/customer-orders')}>
                  Discard
                </button>
                <button className="btn btn-primary" onClick={async () => {
                  await handleSave();
                  navigate('/customer-orders');
                }}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
