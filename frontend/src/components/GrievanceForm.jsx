import { useState, useEffect } from 'react';

const GrievanceForm = ({ onSubmit, editingGrievance, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Academic',
    status: 'Pending'
  });

  useEffect(() => {
    if (editingGrievance) {
      setFormData({
        title: editingGrievance.title,
        description: editingGrievance.description,
        category: editingGrievance.category,
        status: editingGrievance.status
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'Academic',
        status: 'Pending'
      });
    }
  }, [editingGrievance]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    if (!editingGrievance) {
      setFormData({ title: '', description: '', category: 'Academic', status: 'Pending' });
    }
  };

  return (
    <div className="card p-3">
      <h4>{editingGrievance ? 'Edit Grievance' : 'Submit Grievance'}</h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input 
            type="text" 
            className="form-control" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            required 
            maxLength="100"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Category</label>
          <select 
            className="form-select" 
            name="category" 
            value={formData.category} 
            onChange={handleChange}
          >
            <option value="Academic">Academic</option>
            <option value="Hostel">Hostel</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea 
            className="form-control" 
            name="description" 
            rows="4" 
            value={formData.description} 
            onChange={handleChange} 
            required
            maxLength="1000"
          ></textarea>
        </div>
        {editingGrievance && (
          <div className="mb-3">
            <label className="form-label">Status</label>
            <select 
              className="form-select" 
              name="status" 
              value={formData.status} 
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        )}
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary flex-grow-1">
            {editingGrievance ? 'Update' : 'Submit'}
          </button>
          {editingGrievance && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default GrievanceForm;
