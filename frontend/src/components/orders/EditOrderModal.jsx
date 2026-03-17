import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import './OrderModal.css';

const PRODUCTS = [
  'Fiber Internet 300 Mbps',
  '5G Unlimited Mobile Plan',
  'Fiber Internet 1 Gbps',
  'Business Internet 500 Mbps',
  'VoIP Corporate Package',
];

const STATUSES = ['Pending', 'In progress', 'Completed'];
const COUNTRIES = ['United States', 'Canada', 'Australia', 'Singapore', 'Hong Kong'];
const CREATED_BY = ['Mr. Michael Harris', 'Mr. Ryan Cooper', 'Ms. Olivia Carter', 'Mr. Lucas Martin'];

export default function EditOrderModal({ order, onClose, onSubmit }) {
  const [form, setForm] = useState({
    first_name: order.first_name || '',
    last_name: order.last_name || '',
    email: order.email || '',
    phone_number: order.phone_number || '',
    street_address: order.street_address || '',
    city: order.city || '',
    state_province: order.state_province || '',
    postal_code: order.postal_code || '',
    country: order.country || '',
    product: order.product || '',
    quantity: order.quantity || 1,
    unit_price: order.unit_price || 0,
    total_amount: order.total_amount || 0,
    status: order.status || 'Pending',
    created_by: order.created_by || '',
  });

  const handleChange = (field, value) => {
    const updated = { ...form, [field]: value };
    if (field === 'quantity' || field === 'unit_price') {
      updated.total_amount = (Number(updated.quantity) || 0) * (Number(updated.unit_price) || 0);
    }
    setForm(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      customer: {
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        phone_number: form.phone_number,
        street_address: form.street_address,
        city: form.city,
        state_province: form.state_province,
        postal_code: form.postal_code,
        country: form.country,
      },
      order: {
        product: form.product,
        quantity: Number(form.quantity),
        unit_price: Number(form.unit_price),
        total_amount: Number(form.total_amount),
        status: form.status,
        created_by: form.created_by,
      },
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content order-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit order</h2>
          <button className="modal-close" onClick={onClose}><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <h3 className="section-title">Customer Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">First name *</label>
                <input className="form-input" value={form.first_name}
                  onChange={(e) => handleChange('first_name', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email id *</label>
                <input className="form-input" value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Last name *</label>
                <input className="form-input" value={form.last_name}
                  onChange={(e) => handleChange('last_name', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone number *</label>
                <input className="form-input" value={form.phone_number}
                  onChange={(e) => handleChange('phone_number', e.target.value)} />
              </div>
            </div>
            <div className="form-group" style={{ marginTop: 12 }}>
              <label className="form-label">Street address *</label>
              <input className="form-input" value={form.street_address}
                onChange={(e) => handleChange('street_address', e.target.value)} />
            </div>
            <div className="form-grid" style={{ marginTop: 12 }}>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input className="form-input" value={form.city}
                  onChange={(e) => handleChange('city', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">State / Province *</label>
                <input className="form-input" value={form.state_province}
                  onChange={(e) => handleChange('state_province', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Postal code *</label>
                <input className="form-input" value={form.postal_code}
                  onChange={(e) => handleChange('postal_code', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Country *</label>
                <select className="form-select" value={form.country}
                  onChange={(e) => handleChange('country', e.target.value)}>
                  <option value="">Select country</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <h3 className="section-title" style={{ marginTop: 24 }}>Order Information</h3>
            <div className="form-group">
              <label className="form-label">Choose product *</label>
              <select className="form-select" value={form.product}
                onChange={(e) => handleChange('product', e.target.value)}>
                <option value="">Choose product</option>
                {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-grid" style={{ marginTop: 12 }}>
              <div className="form-group">
                <label className="form-label">Quantity *</label>
                <input type="number" className="form-input" value={form.quantity}
                  onChange={(e) => handleChange('quantity', e.target.value)} min="1"
                  onKeyDown={(e) => ['e','E','+','-','.'].includes(e.key) && e.preventDefault()} />
              </div>
              <div className="form-group">
                <label className="form-label">Unit price *</label>
                <div className="currency-input">
                  <span className="currency-symbol">$</span>
                  <input type="number" className="form-input currency-field" value={form.unit_price}
                    onChange={(e) => handleChange('unit_price', e.target.value)} step="0.01" min="0"
                    onKeyDown={(e) => ['e','E','+','-'].includes(e.key) && e.preventDefault()} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Total amount</label>
                <div className="currency-input readonly">
                  <span className="currency-symbol">$</span>
                  <input type="number" className="form-input currency-field" value={form.total_amount} readOnly />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Status *</label>
                <select className="form-select" value={form.status}
                  onChange={(e) => handleChange('status', e.target.value)}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group" style={{ marginTop: 12 }}>
              <label className="form-label">Created by *</label>
              <select className="form-select" value={form.created_by}
                onChange={(e) => handleChange('created_by', e.target.value)}>
                <option value="">Select person</option>
                {CREATED_BY.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
