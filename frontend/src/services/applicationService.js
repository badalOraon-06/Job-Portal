import api from './api';

// Apply for a job (job seeker)
export const applyForJob = async (jobId, coverLetter) => {
  const response = await api.post('/applications', {
    jobId,
    coverLetter,
  });
  return response.data;
};

// Get my applications (job seeker)
export const getMyApplications = async () => {
  const response = await api.get('/applications/my-applications');
  return response.data;
};

// Get applications for a job (recruiter)
export const getJobApplications = async (jobId) => {
  const response = await api.get(`/applications/job/${jobId}`);
  return response.data;
};

// Update application status (recruiter)
export const updateApplicationStatus = async (applicationId, status, notes) => {
  const response = await api.put(`/applications/${applicationId}/status`, {
    status,
    notes,
  });
  return response.data;
};

// Withdraw application (job seeker)
export const withdrawApplication = async (applicationId) => {
  const response = await api.delete(`/applications/${applicationId}`);
  return response.data;
};