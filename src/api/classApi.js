const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }
  return response.json();
};

// Get all classes
export const getClasses = async () => {
  const response = await fetch(`${API_BASE_URL}/classes`);
  return handleResponse(response);
};

// Get class by ID
export const getClassById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/classes/${id}`);
  return handleResponse(response);
};

// Create new class
export const createClass = async (classData, token) => {
  const response = await fetch(`${API_BASE_URL}/classes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(classData),
  });
  return handleResponse(response);
};

// Update class
export const updateClass = async (id, classData, token) => {
  const response = await fetch(`${API_BASE_URL}/classes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(classData),
  });
  return handleResponse(response);
};

// Delete class
export const deleteClass = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/classes/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return handleResponse(response);
};