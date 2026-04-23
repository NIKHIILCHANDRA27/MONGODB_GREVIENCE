import { useState, useEffect } from 'react';
import api from '../api/axios';
import GrievanceForm from '../components/GrievanceForm';
import GrievanceList from '../components/GrievanceList';

const Dashboard = () => {
  const [grievances, setGrievances] = useState([]);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchGrievances = async (searchQuery = '') => {
    try {
      const url = searchQuery ? `/grievances/search?title=${searchQuery}` : '/grievances';
      const res = await api.get(url);
      setGrievances(res.data.data);
    } catch (err) {
      console.error(err);
      setMessage({ type: 'danger', text: 'Error fetching grievances' });
    }
  };

  useEffect(() => {
    fetchGrievances();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchGrievances(search);
  };

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingId) {
        await api.put(`/grievances/${editingId}`, formData);
        setMessage({ type: 'success', text: 'Grievance updated successfully' });
      } else {
        await api.post('/grievances', formData);
        setMessage({ type: 'success', text: 'Grievance submitted successfully' });
      }
      setEditingId(null);
      fetchGrievances();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Error saving grievance' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this grievance?')) {
      try {
        await api.delete(`/grievances/${id}`);
        setMessage({ type: 'success', text: 'Grievance deleted' });
        fetchGrievances();
      } catch (err) {
        setMessage({ type: 'danger', text: 'Error deleting grievance' });
      }
    }
  };

  return (
    <div className="row">
      {message.text && (
        <div className={`alert alert-${message.type} alert-dismissible`} role="alert">
          {message.text}
          <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
        </div>
      )}
      <div className="col-md-4 mb-4">
        <GrievanceForm 
          onSubmit={handleCreateOrUpdate} 
          editingGrievance={grievances.find(g => g._id === editingId)}
          onCancel={() => setEditingId(null)}
        />
      </div>
      <div className="col-md-8">
        <div className="card p-3 mb-4">
          <form onSubmit={handleSearch} className="d-flex">
            <input 
              type="text" 
              className="form-control me-2" 
              placeholder="Search by title..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-outline-success" type="submit">Search</button>
            {search && (
              <button 
                className="btn btn-outline-secondary ms-2" 
                type="button" 
                onClick={() => { setSearch(''); fetchGrievances(); }}
              >
                Clear
              </button>
            )}
          </form>
        </div>
        <GrievanceList 
          grievances={grievances} 
          onEdit={setEditingId} 
          onDelete={handleDelete} 
        />
      </div>
    </div>
  );
};

export default Dashboard;
