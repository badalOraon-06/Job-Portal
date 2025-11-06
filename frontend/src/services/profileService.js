import api from './api';

// Get my profile (job seeker)
export const getMyProfile = async () => {
  const response = await api.get('/profile/me');
  return response.data;
};

// Create or update profile (job seeker)
export const createOrUpdateProfile = async (profileData) => {
  const response = await api.post('/profile', profileData);
  return response.data;
};

// Upload resume
export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  
  const response = await api.post('/upload/resume', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Get my company (recruiter)
export const getMyCompany = async () => {
  const response = await api.get('/company/me');
  return response.data;
};

// Create or update company (recruiter)
export const createOrUpdateCompany = async (companyData) => {
  const response = await api.post('/company', companyData);
  return response.data;
};

// Upload logo
export const uploadLogo = async (file) => {
  const formData = new FormData();
  formData.append('logo', file);
  
  const response = await api.post('/upload/logo', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};