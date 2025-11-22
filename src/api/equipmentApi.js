const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }
  return response.json();
};

// Get all equipment
export const getEquipment = async () => {
  const response = await fetch(`${API_BASE_URL}/equipment`);
  return handleResponse(response);
};

// Get equipment by ID
export const getEquipmentById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/equipment/${id}`);
  return handleResponse(response);
};

// Create new equipment
export const createEquipment = async (equipmentData) => {
  const response = await fetch(`${API_BASE_URL}/equipment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(equipmentData),
  });
  return handleResponse(response);
};

// Update equipment
export const updateEquipment = async (id, equipmentData) => {
  const response = await fetch(`${API_BASE_URL}/equipment/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(equipmentData),
  });
  return handleResponse(response);
};

// Delete equipment
export const deleteEquipment = async (id) => {
  const response = await fetch(`${API_BASE_URL}/equipment/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};