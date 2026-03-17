import { FiX } from 'react-icons/fi';

export default function DeleteDialog({ orderId, onCancel, onConfirm }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Delete</h2>
          <button className="modal-close" onClick={onCancel}><FiX size={20} /></button>
        </div>
        <div className="modal-body confirm-dialog">
          <p>Are you sure you want to delete the {orderId}?</p>
          <div className="confirm-actions">
            <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
