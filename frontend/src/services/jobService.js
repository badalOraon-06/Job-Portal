import api from './api';

// Get all jobs (public)
export const getAllJobs = async () => {
  const response = await api.get('/jobs');
  return response.data;
};

// Get job by ID (public)
export const getJobById = async (id) => {
  const response = await api.get(`/jobs/${id}`);
  return response.data;
};

// Get my jobs (recruiter)
export const getMyJobs = async () => {
  const response = await api.get('/jobs/my-jobs/list');
  return response.data;
};

// Create job (recruiter)
export const createJob = async (jobData) => {
  const response = await api.post('/jobs', jobData);
  return response.data;
};

// Update job (recruiter)
export const updateJob = async (id, jobData) => {
  const response = await api.put(`/jobs/${id}`, jobData);
  return response.data;
};

// Delete job (recruiter)
export const deleteJob = async (id) => {
  const response = await api.delete(`/jobs/${id}`);
  return response.data;
};