import { isAxiosError } from 'axios';
import { axiosInstance } from '../api/axiosInstance';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api.config';
import type {
  ApiResult,
  DrawingResponse,
  LoginDto,
  RegisterDto,
  SaveDrawingDto,
  SaveDrawingResponse,
  UserResponse,
} from '../types/user.types';

interface ErrorBodyShape {
  message?: string;
  error?: string;
  title?: string;
  detail?: string;
  errors?: Record<string, string[]>;
}

function extractErrorMessage(data: unknown, fallback = 'הבקשה נכשלה'): string {
  if (typeof data === 'string' && data.trim().length > 0) {
    return data;
  }

  if (!data || typeof data !== 'object') {
    return fallback;
  }

  const errorBody = data as ErrorBodyShape;
  if (errorBody.message) return errorBody.message;
  if (errorBody.error) return errorBody.error;
  if (errorBody.title) return errorBody.title;
  if (errorBody.detail) return errorBody.detail;

  if (errorBody.errors) {
    const firstErrorKey = Object.keys(errorBody.errors)[0];
    const firstErrors = firstErrorKey ? errorBody.errors[firstErrorKey] : undefined;
    if (firstErrors && firstErrors.length > 0) {
      return firstErrors.join(', ');
    }
  }

  return fallback;
}

async function postJson<TPayload, TResult>(
  endpoint: string,
  payload: TPayload
): Promise<ApiResult<TResult>> {
  try {
    const response = await axiosInstance.post<TResult>(`${API_BASE_URL}${endpoint}`, payload, {
      validateStatus: () => true,
    });

    if (response.status === 200 || response.status === 201) {
      return {
        ok: true,
        status: response.status,
        data: response.data,
      };
    }

    return {
      ok: false,
      status: response.status,
      error: extractErrorMessage(response.data, `הבקשה נכשלה עם קוד ${response.status}`),
    };
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 0;
      const fallbackMessage = status
        ? `הבקשה נכשלה עם קוד ${status}`
        : 'שגיאת תקשורת לשרת';
      return {
        ok: false,
        status,
        error: extractErrorMessage(error.response?.data, fallbackMessage),
      };
    }

    return {
      ok: false,
      status: 0,
      error: error instanceof Error ? error.message : 'שגיאה לא ידועה',
    };
  }
}

async function getJson<TResult>(endpoint: string): Promise<ApiResult<TResult>> {
  try {
    const response = await axiosInstance.get<TResult>(`${API_BASE_URL}${endpoint}`, {
      validateStatus: () => true,
    });

    if (response.status === 200) {
      return {
        ok: true,
        status: response.status,
        data: response.data,
      };
    }

    return {
      ok: false,
      status: response.status,
      error: extractErrorMessage(response.data, `הבקשה נכשלה עם קוד ${response.status}`),
    };
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 0;
      const fallbackMessage = status ? `הבקשה נכשלה עם קוד ${status}` : 'שגיאת תקשורת לשרת';
      return {
        ok: false,
        status,
        error: extractErrorMessage(error.response?.data, fallbackMessage),
      };
    }

    return {
      ok: false,
      status: 0,
      error: error instanceof Error ? error.message : 'שגיאה לא ידועה',
    };
  }
}

export function registerUser(dto: RegisterDto): Promise<ApiResult<UserResponse>> {
  return postJson<RegisterDto, UserResponse>(API_ENDPOINTS.registerUser, dto);
}

export function loginUser(dto: LoginDto): Promise<ApiResult<UserResponse>> {
  return postJson<LoginDto, UserResponse>(API_ENDPOINTS.loginUser, dto);
}

export function saveDrawing(dto: SaveDrawingDto): Promise<ApiResult<SaveDrawingResponse>> {
  return postJson<SaveDrawingDto, SaveDrawingResponse>(API_ENDPOINTS.saveDrawing, dto);
}

export function getDrawingsByUser(userId: number): Promise<ApiResult<DrawingResponse[]>> {
  return getJson<DrawingResponse[]>(API_ENDPOINTS.drawingsByUser(userId));
}
