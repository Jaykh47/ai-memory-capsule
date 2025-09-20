import axios from 'axios';

const API_BASE_URL = import.meta.env.DEV 
  ? 'http://localhost:5000/api' 
  : '/api';

export const createCapsule = async (formData) => {
  const form = new FormData();
  
  if (formData.image) {
    form.append('image', formData.image);
  }
  form.append('userText', formData.userText);
  form.append('unlockDate', formData.unlockDate);

  try {
    const response = await axios.post(
      `${API_BASE_URL}/capsules/create`,
      form,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to create capsule');
  }
};

export const getCapsule = async (id) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/capsules/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Failed to fetch capsule');
  }
};