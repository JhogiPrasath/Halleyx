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

export default function CreateOrderModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', phone_number: '',
    street_address: '', city: '', state_province: '', postal_code: '',
    country: '', product: '', quantity: 1, unit_price: 0,
    total_amount: 0, status: 'Pending', created_by: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.first_name.trim()) errs.first_name = 'This field is required';
    if (!form.last_name.trim()) errs.last_name = 'This field is required';
    if (!form.email.trim()) errs.email = 'This field is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.phone_number.trim()) errs.phone_number = 'This field is required';
    if (!form.street_address.trim()) errs.street_address = 'This field is required';
    if (!form.city.trim()) errs.city = 'This field is required';
    if (!form.state_province.trim()) errs.state_province = 'This field is required';
    if (!form.postal_code.trim()) errs.postal_code = 'This field is required';
    if (!form.country) errs.country = 'This field is required';
    if (!form.product) errs.product = 'This field is required';
    if (!form.quantity || Number(form.quantity) < 1) errs.quantity = 'Quantity must be at least 1';
    if (!form.unit_price || Number(form.unit_price) <= 0) errs.unit_price = 'This field is required';
    if (!form.created_by) errs.created_by = 'This field is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field, value) => {
    const updated = { ...form, [field]: value };
    if (field === 'quantity' || field === 'unit_price') {
      updated.total_amount = (Number(updated.quantity) || 0) * (Number(updated.unit_price) || 0);
    }
    setForm(updated);
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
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
          <h2>Create order</h2>
          <button className="modal-close" onClick={onClose}><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <h3 className="section-title">Customer Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">First name *</label>
                <input className={`form-input ${errors.first_name ? 'error' : ''}`}
                  value={form.first_name} onChange={(e) => handleChange('first_name', e.target.value)} placeholder="First name *" />
                {errors.first_name && <span className="form-error">{errors.first_name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Email id *</label>
                <input className={`form-input ${errors.email ? 'error' : ''}`}
                  value={form.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="Email id *" />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Last name *</label>
                <input className={`form-input ${errors.last_name ? 'error' : ''}`}
                  value={form.last_name} onChange={(e) => handleChange('last_name', e.target.value)} placeholder="Last name *" />
                {errors.last_name && <span className="form-error">{errors.last_name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Phone number *</label>
                <input className={`form-input ${errors.phone_number ? 'error' : ''}`}
                  value={form.phone_number} onChange={(e) => handleChange('phone_number', e.target.value)} placeholder="Phone number *" />
                {errors.phone_number && <span className="form-error">{errors.phone_number}</span>}
              </div>
            </div>
            <div className="form-group" style={{ marginTop: 12 }}>
              <label className="form-label">Street address *</label>
              <input className={`form-input ${errors.street_address ? 'error' : ''}`}
                value={form.street_address} onChange={(e) => handleChange('street_address', e.target.value)} placeholder="Street address *" />
              {errors.street_address && <span className="form-error">{errors.street_address}</span>}
            </div>
            <div className="form-grid" style={{ marginTop: 12 }}>
              <div className="form-group">
                <label className="form-label">City *</label>
                <input className={`form-input ${errors.city ? 'error' : ''}`}
                  value={form.city} onChange={(e) => handleChange('city', e.target.value)} placeholder="City *" />
              </div>
              <div className="form-group">
                <label className="form-label">State / Province *</label>
                <input className={`form-input ${errors.state_province ? 'error' : ''}`}
                  value={form.state_province} onChange={(e) => handleChange('state_province', e.target.value)} placeholder="State / Province *" />
              </div>
              <div className="form-group">
                <label className="form-label">Postal code *</label>
                <input className={`form-input ${errors.postal_code ? 'error' : ''}`}
                  value={form.postal_code} onChange={(e) => handleChange('postal_code', e.target.value)} placeholder="Postal code *" />
              </div>
              <div className="form-group">
                <label className="form-label">Country *</label>
                <select className={`form-select ${errors.country ? 'error' : ''}`}
                  value={form.country} onChange={(e) => handleChange('country', e.target.value)}>
                  <option value="">Select country</option>
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <h3 className="section-title" style={{ marginTop: 24 }}>Order Information</h3>
            <div className="form-group">
              <label className="form-label">Choose product *</label>
              <select className={`form-select ${errors.product ? 'error' : ''}`}
                value={form.product} onChange={(e) => handleChange('product', e.target.value)}>
                <option value="">Choose product *</option>
                {PRODUCTS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-grid" style={{ marginTop: 12 }}>
              <div className="form-group">
                <label className="form-label">Quantity *</label>
                <input type="number" className={`form-input ${errors.quantity ? 'error' : ''}`}
                  value={form.quantity} onChange={(e) => handleChange('quantity', e.target.value)} min="1"
                  onKeyDown={(e) => ['e','E','+','-','.'].includes(e.key) && e.preventDefault()} />
                {errors.quantity && <span className="form-error">{errors.quantity}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Unit price *</label>
                <div className={`currency-input ${errors.unit_price ? 'error' : ''}`}>
                  <span className="currency-symbol">$</span>
                  <input type="number" className="form-input currency-field"
                    value={form.unit_price} onChange={(e) => handleChange('unit_price', e.target.value)} step="0.01" min="0"
                    onKeyDown={(e) => ['e','E','+','-'].includes(e.key) && e.preventDefault()} />
                </div>
                {errors.unit_price && <span className="form-error">{errors.unit_price}</span>}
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
              <select className={`form-select ${errors.created_by ? 'error' : ''}`}
                value={form.created_by} onChange={(e) => handleChange('created_by', e.target.value)}>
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
