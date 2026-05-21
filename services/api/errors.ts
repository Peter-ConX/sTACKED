import { ApiError, type ApiErrorCode } from '@/types/api';

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function toApiError(error: unknown): ApiError {
  if (isApiError(error)) return error;
  if (error instanceof Error) {
    return new ApiError(error.message, 'UNKNOWN');
  }
  return new ApiError('An unexpected error occurred', 'UNKNOWN');
}

export function mapHttpStatusToCode(status: number): ApiErrorCode {
  if (status === 401 || status === 403) return 'UNAUTHORIZED';
  if (status === 404) return 'NOT_FOUND';
  if (status >= 500) return 'SERVER_ERROR';
  return 'UNKNOWN';
}
