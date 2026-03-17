import { useState } from 'react';
import { FiBarChart2, FiTrendingUp, FiPieChart, FiGrid, FiActivity } from 'react-icons/fi';
import { HiOutlineTableCells } from 'react-icons/hi2';
import { TbChartDots3 } from 'react-icons/tb';
import './WidgetLibrary.css';

const WIDGET_CATEGORIES = [
  {
    name: 'Charts',
    key: 'charts',
    items: [
      { type: 'bar_chart', label: 'Bar Chart', icon: FiBarChart2, color: '#54BD95' },
      { type: 'line_chart', label: 'Line Chart', icon: FiTrendingUp, color: '#54BD95' },
      { type: 'pie_chart', label: 'Pie Chart', icon: FiPieChart, color: '#54BD95' },
      { type: 'area_chart', label: 'Area Chart', icon: FiActivity, color: '#54BD95' },
      { type: 'scatter_plot', label: 'Scatter Plot', icon: TbChartDots3, color: '#54BD95' },
    ],
  },
  {
    name: 'Tables',
    key: 'tables',
    items: [
      { type: 'table', label: 'Table', icon: HiOutlineTableCells, color: '#54BD95' },
    ],
  },
  {
    name: 'KPIs',
    key: 'kpis',
    items: [
      { type: 'kpi', label: 'KPI Value', icon: FiGrid, color: '#54BD95' },
    ],
  },
];

export default function WidgetLibrary({ onAdd }) {
  const [expanded, setExpanded] = useState({ charts: true, tables: true, kpis: true });

  const toggleCategory = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="widget-library">
      {WIDGET_CATEGORIES.map((cat) => (
        <div key={cat.key} className="widget-category">
          <button
            className={`category-header ${expanded[cat.key] ? 'expanded' : ''}`}
            onClick={() => toggleCategory(cat.key)}
          >
            <span>{cat.name}</span>
            <span className="chevron">{expanded[cat.key] ? '▲' : '▼'}</span>
          </button>
          {expanded[cat.key] && (
            <div className="category-items">
              {cat.items.map((item) => (
                <button
                  key={item.type}
                  className="widget-item"
                  onClick={() => onAdd(item.type)}
                >
                  <span className="widget-drag-handle">⋮⋮</span>
                  <item.icon size={16} color={item.color} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
