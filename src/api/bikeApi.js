import axiosClient from './axiosClient';

// Get all bikes of logged in user
export const fetchBikes = async () => {
  return await axiosClient.get('/bikes');
};

// Get single bike by ID
export const fetchBikeById = async (id) => {
  return await axiosClient.get(`/bikes/${id}`);
};

// Create a new bike
export const createBike = async (bikeData) => {
  return await axiosClient.post('/bikes', bikeData);
};

// Update bike details
export const updateBike = async (id, bikeData) => {
  return await axiosClient.put(`/bikes/${id}`, bikeData);
};

// Delete bike
export const deleteBike = async (id) => {
  return await axiosClient.delete(`/bikes/${id}`);
};
