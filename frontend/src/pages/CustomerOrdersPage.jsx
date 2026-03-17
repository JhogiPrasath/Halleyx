import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { FiBarChart2, FiGrid } from 'react-icons/fi';
import OrderTableView from '../components/orders/OrderTableView';
import DashboardView from '../components/dashboard/DashboardView';
import ConfigureDashboard from '../components/dashboard/ConfigureDashboard';
import './CustomerOrdersPage.css';

export default function CustomerOrdersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isConfiguring = location.pathname.includes('/configure');

  const getActiveTab = () => {
    if (location.pathname.includes('/table')) return 'table';
    return 'dashboard';
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());

  useEffect(() => {
    setActiveTab(getActiveTab());
  }, [location.pathname]);

  if (isConfiguring) {
    return <ConfigureDashboard />;
  }

  return (
    <div className="customer-orders-page">
      <div className="page-container">
        <div className="page-header">
          <div>
            <h1>Customer Orders</h1>
            <p className="page-subtitle">View and manage customer orders and details</p>
          </div>
        </div>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('dashboard');
              navigate('/customer-orders');
            }}
          >
            <FiBarChart2 size={16} />
            Dashboard
          </button>
          <button
            className={`tab ${activeTab === 'table' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('table');
              navigate('/customer-orders/table');
            }}
          >
            <FiGrid size={16} />
            Table
          </button>
        </div>

        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/table" element={<OrderTableView />} />
        </Routes>
      </div>
    </div>
  );
}
