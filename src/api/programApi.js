const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }
  return response.json();
};

// Get all programs
export const getPrograms = async () => {
  const response = await fetch(`${API_BASE_URL}/programs`);
  return handleResponse(response);
};

// Get program by ID
export const getProgramById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/programs/${id}`);
  return handleResponse(response);
};

// Create new program
export const createProgram = async (programData, token) => {
  const response = await fetch(`${API_BASE_URL}/programs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(programData),
  });
  return handleResponse(response);
};

// Update program
export const updateProgram = async (id, programData, token) => {
  const response = await fetch(`${API_BASE_URL}/programs/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(programData),
  });
  return handleResponse(response);
};

// Delete program
export const deleteProgram = async (id, token) => {
  const response = await fetch(`${API_BASE_URL}/programs/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return handleResponse(response);
};