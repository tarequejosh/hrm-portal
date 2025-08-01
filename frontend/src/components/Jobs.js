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
  const API_URL = 'http://localhost:8080/api/jobs';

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
    </div>
  );
};

export default Jobs;
