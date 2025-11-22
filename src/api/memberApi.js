const API_BASE_URL = 'http://localhost:5000/api/v1';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }
  return response.json();
};

// Get all members
export const getMembers = async () => {
  const response = await fetch(`${API_BASE_URL}/members`);
  return handleResponse(response);
};

// Get member by ID
export const getMemberById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/members/${id}`);
  return handleResponse(response);
};

// Create new member
export const createMember = async (memberData) => {
  const response = await fetch(`${API_BASE_URL}/members`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(memberData),
  });
  return handleResponse(response);
};

// Update member
export const updateMember = async (id, memberData) => {
  const response = await fetch(`${API_BASE_URL}/members/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(memberData),
  });
  return handleResponse(response);
};

// Delete member
export const deleteMember = async (id) => {
  const response = await fetch(`${API_BASE_URL}/members/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};