import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [newJob, setNewJob] = useState({ 
    title: '', 
    description: '', 
    department: '', 
    location: '' 
  });
  const [selectedJob, setSelectedJob] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [showEmployees, setShowEmployees] = useState(false);
  const API_URL = 'http://localhost:8080/api/jobs';
  const EMPLOYEE_API_URL = 'http://localhost:8081/api/employees';

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get(API_URL);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const fetchEmployeesForJob = async (jobId) => {
    try {
      const response = await axios.get(`${EMPLOYEE_API_URL}/job/${jobId}`);
      setEmployees(response.data);
      setShowEmployees(true);
    } catch (error) {
      console.error('Error fetching employees for job:', error);
    }
  };

  const handleViewEmployees = (job) => {
    setSelectedJob(job);
    fetchEmployeesForJob(job.id);
  };

  const handleCloseEmployees = () => {
    setShowEmployees(false);
    setSelectedJob(null);
    setEmployees([]);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewJob({ ...newJob, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, newJob);
      setNewJob({ title: '', description: '', department: '', location: '' });
      fetchJobs();
    } catch (error) {
      console.error('Error creating job:', error);
    }
  };

  return (
    <div>
      <h2>Job Postings</h2>
      
      <div className="card mb-4">
        <div className="card-header">
          <h4>Post New Job</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Job Title"
                value={newJob.title}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                name="description"
                className="form-control"
                placeholder="Job Description"
                value={newJob.description}
                onChange={handleInputChange}
                rows="3"
                required
              ></textarea>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="department"
                  className="form-control"
                  placeholder="Department"
                  value={newJob.department}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Location"
                  value={newJob.location}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Post Job</button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h4>Available Jobs</h4>
        </div>
        <div className="card-body">
          {jobs.length > 0 ? (
            <div className="row">
              {jobs.map((job) => (
                <div key={job.id} className="col-md-6 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h5 className="card-title">{job.title}</h5>
                      <h6 className="card-subtitle mb-2 text-muted">
                        {job.department} • {job.location}
                      </h6>
                      <p className="card-text">{job.description}</p>
                      <button 
                        className="btn btn-sm btn-outline-primary mt-2"
                        onClick={() => handleViewEmployees(job)}
                      >
                        View Employees ({job.employeeCount || 0})
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No job postings available.</p>
          )}
        </div>
      </div>

      {/* Employees Modal */}
      {showEmployees && selectedJob && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Employees for {selectedJob.title}</h5>
                <button type="button" className="btn-close" onClick={handleCloseEmployees}></button>
              </div>
              <div className="modal-body">
                {employees.length > 0 ? (
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee) => (
                        <tr key={employee.id}>
                          <td>{employee.name}</td>
                          <td>{employee.email}</td>
                          <td>{employee.department}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No employees found for this job.</p>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleCloseEmployees}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;
