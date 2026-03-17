import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import './WidgetConfigPanel.css';

const METRICS = [
  'order_id', 'customer_id', 'first_name', 'last_name', 'email',
  'product', 'quantity', 'unit_price', 'total_amount', 'status', 'created_by',
];

const AGGREGATIONS = ['Count', 'Sum', 'Average', 'Min'];
const DATA_FORMATS = ['Number', 'Currency'];
const SORT_ORDERS = ['Ascending', 'Descending'];
const FILTER_OPERATORS = ['=', '>', '>=', '<', '<=', 'Contains'];
const FILTER_ATTRIBUTES = ['Product', 'Quantity', 'Status'];
const AXIS_OPTIONS = ['status', 'product', 'created_by', 'quantity', 'unit_price', 'total_amount', 'order_date'];
const COLUMN_OPTIONS = [
  'order_id', 'customer_id', 'first_name', 'last_name', 'email',
  'phone_number', 'street_address', 'city', 'state_province',
  'postal_code', 'country', 'product', 'quantity', 'unit_price',
  'total_amount', 'status', 'created_by', 'order_date',
];

const WIDGET_TYPE_LABELS = {
  bar_chart: 'Bar Chart',
  line_chart: 'Line Chart',
  pie_chart: 'Pie Chart',
  area_chart: 'Area Chart',
  scatter_plot: 'Scatter Plot',
  table: 'Table',
  kpi: 'KPI',
};

export default function WidgetConfigPanel({ widget, onUpdate, onAdd, onClose }) {
  const [form, setForm] = useState({ ...widget });
  const [activeTab, setActiveTab] = useState('data');

  useEffect(() => {
    setForm({ ...widget });
  }, [widget.widget_id]);

  const update = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    onUpdate(updated);
  };

  const updateDataSetting = (field, value) => {
    const updated = {
      ...form,
      data_settings: { ...form.data_settings, [field]: value },
    };
    setForm(updated);
    onUpdate(updated);
  };

  const updateStyleSetting = (field, value) => {
    const updated = {
      ...form,
      style_settings: { ...form.style_settings, [field]: value },
    };
    setForm(updated);
    onUpdate(updated);
  };

  const toggleColumn = (col) => {
    const cols = form.data_settings?.columns || [];
    const updated = cols.includes(col)
      ? cols.filter((c) => c !== col)
      : [...cols, col];
    updateDataSetting('columns', updated);
  };

  const isChart = ['bar_chart', 'line_chart', 'area_chart', 'scatter_plot'].includes(form.widget_type);
  const isPie = form.widget_type === 'pie_chart';
  const isKpi = form.widget_type === 'kpi';
  const isTable = form.widget_type === 'table';

  return (
    <div className="widget-config-panel">
      <div className="config-panel-header">
        <h3>Widget configuration</h3>
        <button className="modal-close" onClick={onClose}><FiX size={18} /></button>
      </div>

      {isTable && (
        <div className="config-tabs">
          <button
            className={`config-tab ${activeTab === 'data' ? 'active' : ''}`}
            onClick={() => setActiveTab('data')}
          >
            Data
          </button>
          <button
            className={`config-tab ${activeTab === 'styling' ? 'active' : ''}`}
            onClick={() => setActiveTab('styling')}
          >
            Styling
          </button>
        </div>
      )}

      <div className="config-panel-body">
        {activeTab === 'data' ? (
          <>
            {/* Common fields */}
            <div className="form-group">
              <label className="form-label">Widget title *</label>
              <input className="form-input" value={form.widget_title}
                onChange={(e) => update('widget_title', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Widget type *</label>
              <select className="form-select" value={form.widget_type} disabled>
                {Object.entries(WIDGET_TYPE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-textarea" value={form.description || ''}
                onChange={(e) => update('description', e.target.value)}
                rows={3} />
            </div>

            <h4 className="config-section-title">Widget size</h4>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Width (Columns) *</label>
                <select className="form-select" value={form.width}
                  onChange={(e) => update('width', Number(e.target.value))}>
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Height (Rows) *</label>
                <select className="form-select" value={form.height}
                  onChange={(e) => update('height', Number(e.target.value))}>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>

            <h4 className="config-section-title">Data setting</h4>

            {/* KPI specific */}
            {isKpi && (
              <>
                <div className="form-group">
                  <label className="form-label">Select metric *</label>
                  <select className="form-select" value={form.data_settings?.metric || ''}
                    onChange={(e) => updateDataSetting('metric', e.target.value)}>
                    <option value="">Select metric *</option>
                    {METRICS.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Aggregation *</label>
                  <select className="form-select" value={form.data_settings?.aggregation || 'Count'}
                    onChange={(e) => updateDataSetting('aggregation', e.target.value)}>
                    {AGGREGATIONS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Data format *</label>
                  <select className="form-select" value={form.data_settings?.data_format || 'Number'}
                    onChange={(e) => updateDataSetting('data_format', e.target.value)}>
                    {DATA_FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Decimal Precision *</label>
                  <input type="number" className="form-input"
                    value={form.data_settings?.decimal_precision ?? 0}
                    onChange={(e) => updateDataSetting('decimal_precision', Number(e.target.value))}
                    min="0" max="4" />
                </div>
              </>
            )}

            {/* Chart specific */}
            {isChart && (
              <>
                <div className="form-group">
                  <label className="form-label">Choose X - axis data</label>
                  <select className="form-select" value={form.data_settings?.x_axis || ''}
                    onChange={(e) => updateDataSetting('x_axis', e.target.value)}>
                    <option value="">Choose X - axis data</option>
                    {AXIS_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Choose Y - axis data</label>
                  <select className="form-select" value={form.data_settings?.y_axis || ''}
                    onChange={(e) => updateDataSetting('y_axis', e.target.value)}>
                    <option value="">Choose Y - axis data</option>
                    {AXIS_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <label className="checkbox-label">
                  <input type="checkbox"
                    checked={form.data_settings?.show_data_label || false}
                    onChange={(e) => updateDataSetting('show_data_label', e.target.checked)} />
                  Show data label
                </label>
              </>
            )}

            {/* Pie specific */}
            {isPie && (
              <>
                <div className="form-group">
                  <label className="form-label">Choose chart data *</label>
                  <select className="form-select" value={form.data_settings?.chart_data || ''}
                    onChange={(e) => updateDataSetting('chart_data', e.target.value)}>
                    <option value="">Choose chart data *</option>
                    {AXIS_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <label className="checkbox-label">
                  <input type="checkbox"
                    checked={form.data_settings?.show_legend !== false}
                    onChange={(e) => updateDataSetting('show_legend', e.target.checked)} />
                  Show legend
                </label>
              </>
            )}

            {/* Table specific */}
            {isTable && (
              <>
                <div className="form-group">
                  <label className="form-label">Choose columns</label>
                  <div className="column-chips">
                    {(form.data_settings?.columns || []).map((col) => (
                      <span key={col} className="column-chip">
                        {col}
                        <button onClick={() => toggleColumn(col)}><FiX size={12} /></button>
                      </span>
                    ))}
                  </div>
                  <select className="form-select"
                    onChange={(e) => { if (e.target.value) toggleColumn(e.target.value); e.target.value = ''; }}>
                    <option value="">Add column...</option>
                    {COLUMN_OPTIONS.filter(c => !(form.data_settings?.columns || []).includes(c))
                      .map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Sort by</label>
                  <select className="form-select" value={form.data_settings?.sort_by || ''}
                    onChange={(e) => updateDataSetting('sort_by', e.target.value)}>
                    <option value="">Select field</option>
                    {COLUMN_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Sort order</label>
                  <select className="form-select" value={form.data_settings?.sort_order || 'Ascending'}
                    onChange={(e) => updateDataSetting('sort_order', e.target.value)}>
                    {SORT_ORDERS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Pagination</label>
                  <select className="form-select" value={form.data_settings?.pagination || 5}
                    onChange={(e) => updateDataSetting('pagination', Number(e.target.value))}>
                    {[5, 10, 15, 20].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <label className="checkbox-label">
                  <input type="checkbox"
                    checked={form.data_settings?.apply_filter || false}
                    onChange={(e) => updateDataSetting('apply_filter', e.target.checked)} />
                  Apply filter
                </label>
                {form.data_settings?.apply_filter && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Choose attribute</label>
                      <select className="form-select" value={form.data_settings?.filter_attribute || ''}
                        onChange={(e) => updateDataSetting('filter_attribute', e.target.value)}>
                        <option value="">Choose attribute</option>
                        {FILTER_ATTRIBUTES.map(a => <option key={a} value={a.toLowerCase()}>{a}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Operator</label>
                      <select className="form-select" value={form.data_settings?.filter_operator || ''}
                        onChange={(e) => updateDataSetting('filter_operator', e.target.value)}>
                        <option value="">Select operator</option>
                        {FILTER_OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Value</label>
                      <input className="form-input" value={form.data_settings?.filter_value || ''}
                        onChange={(e) => updateDataSetting('filter_value', e.target.value)} />
                    </div>
                  </>
                )}
              </>
            )}
          </>
        ) : (
          /* Styling tab - for Table only */
          <>
            <div className="form-group">
              <label className="form-label">Font size *</label>
              <div className="input-suffix">
                <input type="number" className="form-input"
                  value={form.style_settings?.font_size || 14}
                  onChange={(e) => updateStyleSetting('font_size', Number(e.target.value))}
                  min="12" max="20" />
                <span className="suffix">px</span>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Header background</label>
              <div className="color-input">
                <input type="color" value={form.style_settings?.header_background || '#D8D8D8'}
                  onChange={(e) => updateStyleSetting('header_background', e.target.value)} />
                <input className="form-input" value={form.style_settings?.header_background || '#D8D8D8'}
                  onChange={(e) => updateStyleSetting('header_background', e.target.value)} />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="config-panel-footer">
        <button className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary btn-sm" onClick={() => onAdd(form)}>Add</button>
      </div>
    </div>
  );
}
