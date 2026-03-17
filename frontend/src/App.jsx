import { Routes, Route, Navigate } from 'react-router-dom'
import CustomerOrdersPage from './pages/CustomerOrdersPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/customer-orders" replace />} />
        <Route path="/customer-orders/*" element={<CustomerOrdersPage />} />
      </Routes>
    </div>
  )
}

export default App
