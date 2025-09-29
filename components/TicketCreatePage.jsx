import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const TicketCreatePage = () => {
  const [formData, setFormData] = useState({
    ticketId: '',
    summary: '',
    priority: 'LOW',
    status: 'OPEN',
    type: 'BUG',
    createdDate: '',
    dueDate: '',
    assignee: '',
    reporter: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Ticket Created:', formData);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Create Ticket</h2>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          {[
            { label: <b>Ticket ID</b>, name: 'ticketId' },
            { label: <b>Summary</b>, name: 'summary' },
            { label: <b>Assignee</b>, name: 'assignee' },
            { label: <b>Reporter</b>, name: 'reporter' },
          ].map(({ label, name }) => (
            <div className="col-md-6" key={name}>
              <label className="form-label">{label}</label>
              <input
                type="text"
                className="form-control"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div className="col-md-4">
            <label className="form-label"><b>Priority</b></label>
            <select name="priority" className="form-select" value={formData.priority} onChange={handleChange}>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label"><b>Status</b></label>
            <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label"><b>Type</b></label>
            <select name="type" className="form-select" value={formData.type} onChange={handleChange}>
              <option value="BUG">Bug</option>
              <option value="TASK">Task</option>
              <option value="STORY">Story</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label"><b>Created Date</b></label>
            <input
              type="date"
              className="form-control"
              name="createdDate"
              value={formData.createdDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><b>Due Date</b></label>
            <input
              type="date"
              className="form-control"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 text-center mt-4">
            <button type="submit" className="btn btn-primary w-50">Create Ticket</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TicketCreatePage;
