export default function KpiWidget({ widget, data, stats }) {
  const value = data?.value ?? 0;
  const format = widget.data_settings?.data_format || 'Number';
  const precision = widget.data_settings?.decimal_precision ?? 0;

  let displayValue;
  if (format === 'Currency') {
    displayValue = `$ ${Number(value).toLocaleString('en-US', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    })}`;
  } else {
    displayValue = Number(value).toLocaleString('en-US', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    });
  }

  return (
    <div className="kpi-card">
      <div className="kpi-label">{widget.widget_title || 'Untitled'}</div>
      <div className="kpi-value">{displayValue}</div>
    </div>
  );
}
