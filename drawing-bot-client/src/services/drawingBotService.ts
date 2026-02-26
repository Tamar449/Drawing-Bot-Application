import { axiosInstance } from '../api/axiosInstance';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api.config';
import type { DrawingState } from '../types/drawing.types';

export interface DrawingProcessRequest {
  prompt: string;
  currentDrawing: DrawingState;
  canvasWidth: number;
  canvasHeight: number;
}

export interface DrawingProcessResponse {
  message: string;
  newDrawing: DrawingState;
}

const DRAWING_API_URL = `${API_BASE_URL}${API_ENDPOINTS.drawingProcess}`;

export async function processDrawingPrompt(
  payload: DrawingProcessRequest
): Promise<DrawingProcessResponse> {
  const requestPayload = {
    prompt: payload.prompt,
    currentDrawing: payload.currentDrawing,
    canvasWidth: payload.canvasWidth,
    canvasHeight: payload.canvasHeight,
  };
  console.log('payload:', requestPayload);

  const response = await axiosInstance.post<DrawingProcessResponse>(DRAWING_API_URL, requestPayload);
  console.log(response.data);

  return response.data;
};

