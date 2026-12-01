import axiosClient from './axiosClient';

export const uploadManualApi = async (formData) => {
  return await axiosClient.post('/manuals/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const fetchManualsApi = async (params) => {
  return await axiosClient.get('/manuals', { params });
};

export const deleteManualApi = async (id) => {
  return await axiosClient.delete(`/manuals/${id}`);
};
