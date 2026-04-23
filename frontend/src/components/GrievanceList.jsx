const GrievanceList = ({ grievances, onEdit, onDelete }) => {
  if (grievances.length === 0) {
    return <div className="alert alert-info">No grievances found.</div>;
  }

  return (
    <div>
      {grievances.map((grievance) => (
        <div className="card mb-3" key={grievance._id}>
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="card-title mb-0">{grievance.title}</h5>
              <span className={`badge bg-${grievance.status === 'Resolved' ? 'success' : 'warning'}`}>
                {grievance.status}
              </span>
            </div>
            <h6 className="card-subtitle mb-2 text-muted">Category: {grievance.category}</h6>
            <p className="card-text">{grievance.description}</p>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <small className="text-muted">
                Submitted on: {new Date(grievance.createdAt).toLocaleDateString()}
              </small>
              <div className="btn-group">
                <button 
                  className="btn btn-sm btn-outline-primary" 
                  onClick={() => onEdit(grievance._id)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-sm btn-outline-danger" 
                  onClick={() => onDelete(grievance._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GrievanceList;
