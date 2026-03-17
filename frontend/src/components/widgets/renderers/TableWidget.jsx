export default function TableWidget({ widget, data }) {
  const tableData = data?.data || [];
  const columns = widget.data_settings?.columns || [];
  const fontSize = widget.style_settings?.font_size || 14;
  const headerBg = widget.style_settings?.header_background || '#D8D8D8';

  const displayColumns = columns.length > 0 ? columns : Object.keys(tableData[0] || {}).filter(k => k !== '_id');

  return (
    <div>
      <h3>{widget.widget_title || 'Untitled'}</h3>
      <div style={{ overflowX: 'auto', marginTop: 12 }}>
        <table className="data-table" style={{ fontSize: `${fontSize}px` }}>
          <thead>
            <tr>
              {displayColumns.map((col) => (
                <th key={col} style={{ background: headerBg }}>
                  {col.replace(/_/g, ' ')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.length === 0 ? (
              <tr>
                <td colSpan={displayColumns.length} style={{ textAlign: 'center', padding: 24, color: '#667085' }}>
                  No data
                </td>
              </tr>
            ) : (
              tableData.map((row, idx) => (
                <tr key={idx}>
                  {displayColumns.map((col) => (
                    <td key={col}>{row[col] ?? '-'}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
