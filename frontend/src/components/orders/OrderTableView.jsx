import { useState, useEffect } from 'react';
import { FiSearch, FiPlus, FiMoreVertical, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { HiOutlineClipboardDocumentList } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { ordersApi } from '../../api';
import CreateOrderModal from './CreateOrderModal';
import EditOrderModal from './EditOrderModal';
import DeleteDialog from './DeleteDialog';
import './OrderTableView.css';

export default function OrderTableView() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [editOrder, setEditOrder] = useState(null);
  const [deleteOrder, setDeleteOrder] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);

  const fetchOrders = async (signal) => {
    try {
      setLoading(true);
      const res = await ordersApi.getAll(search);
      if (!signal?.aborted) {
        setOrders(res.data.orders || []);
      }
    } catch (err) {
      if (!signal?.aborted) {
        console.error('Failed to fetch orders:', err.response?.data || err.message);
        toast.error('Failed to fetch orders');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchOrders(controller.signal);
    return () => controller.abort();
  }, [search]);

  const handleCreate = async (data) => {
    try {
      const res = await ordersApi.create(data);
      toast.success(
        `Nice work! Your new order "${res.data.order.order_id}" is now in the list!`,
        { icon: '✅' }
      );
      setShowCreate(false);
      fetchOrders();
    } catch (err) {
      console.error('Error creating order:', err.response?.data || err.message);
      toast.error(err.response?.data?.detail || 'Failed to create order');
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      await ordersApi.update(id, data);
      toast.success('All set! Your changes have been saved successfully!', { icon: '✅' });
      setEditOrder(null);
      fetchOrders();
    } catch (err) {
      toast.error('Failed to update order');
    }
  };

  const handleDelete = async (id) => {
    try {
      await ordersApi.delete(id);
      toast.success('Order deleted successfully', { icon: '✅' });
      setDeleteOrder(null);
      fetchOrders();
    } catch (err) {
      toast.error('Failed to delete order');
    }
  };

  const handleContextMenu = (e, order) => {
    e.stopPropagation();
    setContextMenu(contextMenu?._id === order._id ? null : order);
  };

  return (
    <div className="order-table-view">
      <div className="table-toolbar">
        <div className="search-input">
          <FiSearch className="search-icon" size={16} />
          <input
            className="form-input"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <FiPlus size={16} />
          Create order
        </button>
      </div>

      {!loading && orders.length === 0 && !search ? (
        <div className="empty-state">
          <HiOutlineClipboardDocumentList size={64} />
          <h3>No Orders Yet</h3>
          <p>Click Create Order to enter your order information</p>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
            <FiPlus size={16} />
            Create order
          </button>
        </div>
      ) : (
        <div className="table-container card">
          <table className="data-table">
            <thead>
              <tr>
                <th>S.no</th>
                <th>Order ID</th>
                <th>Order date</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Unit price</th>
                <th>Total amount</th>
                <th>Status</th>
                <th>Created by</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr key={order._id}>
                  <td>{idx + 1}</td>
                  <td className="order-id-cell">{order.order_id}</td>
                  <td>{order.order_date}</td>
                  <td>{order.product}</td>
                  <td>{order.quantity}</td>
                  <td>$ {order.unit_price?.toFixed(2)}</td>
                  <td>$ {order.total_amount?.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${order.status?.toLowerCase().replace(' ', '-')}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>Mr. {order.first_name} {order.last_name}</td>
                  <td className="actions-cell">
                    <button
                      className="action-btn"
                      onClick={(e) => handleContextMenu(e, order)}
                    >
                      <FiMoreVertical size={16} />
                    </button>
                    {contextMenu?._id === order._id && (
                      <div className="context-menu">
                        <button onClick={() => { setEditOrder(order); setContextMenu(null); }}>
                          <FiEdit2 size={14} /> Edit
                        </button>
                        <button className="danger" onClick={() => { setDeleteOrder(order); setContextMenu(null); }}>
                          <FiTrash2 size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showCreate && (
        <CreateOrderModal
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreate}
        />
      )}

      {editOrder && (
        <EditOrderModal
          order={editOrder}
          onClose={() => setEditOrder(null)}
          onSubmit={(data) => handleUpdate(editOrder._id, data)}
        />
      )}

      {deleteOrder && (
        <DeleteDialog
          orderId={deleteOrder.order_id}
          onCancel={() => setDeleteOrder(null)}
          onConfirm={() => handleDelete(deleteOrder._id)}
        />
      )}
    </div>
  );
}
