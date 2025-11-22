const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }
  return response.json();
};

// Get all trainers
export const getTrainers = async () => {
  const response = await fetch(`${API_BASE_URL}/trainers`);
  return handleResponse(response);
};

// Get trainer by ID
export const getTrainerById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/trainers/${id}`);
  return handleResponse(response);
};

// Create new trainer
export const createTrainer = async (trainerData) => {
  const response = await fetch(`${API_BASE_URL}/trainers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(trainerData),
  });
  return handleResponse(response);
};

// Update trainer
export const updateTrainer = async (id, trainerData) => {
  const response = await fetch(`${API_BASE_URL}/trainers/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(trainerData),
  });
  return handleResponse(response);
};

// Delete trainer
export const deleteTrainer = async (id) => {
  const response = await fetch(`${API_BASE_URL}/trainers/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};