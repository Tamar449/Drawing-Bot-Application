export const API_BASE_URL = 'https://localhost:7092';

export const API_ENDPOINTS = {
  drawingProcess: '/api/drawing/process',
  registerUser: '/api/users/register',
  loginUser: '/api/users/login',
  saveDrawing: '/api/Drawing',
  drawingsByUser: (userId: number) => `/api/Drawing/user/${userId}`,
} as const;
