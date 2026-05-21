import { ApiError, type ApiRequestOptions, type ApiResult } from '@/types/api';
import { delay } from '@/utils/delay';
import { mapHttpStatusToCode } from './errors';
import { networkService } from './network';

const DEFAULT_TIMEOUT = 12000;
const DEFAULT_RETRIES = 2;
const DEFAULT_RETRY_DELAY = 800;

/**
 * Production-grade API client with timeout, retry, and offline detection.
 */
export async function apiRequest<T>(
  executor: (signal: AbortSignal) => Promise<T>,
  options: ApiRequestOptions = {}
): Promise<ApiResult<T>> {
  const {
    timeoutMs = DEFAULT_TIMEOUT,
    retries = DEFAULT_RETRIES,
    retryDelayMs = DEFAULT_RETRY_DELAY,
    signal: externalSignal,
  } = options;

  if (!networkService.isOnline) {
    const online = await networkService.checkConnectivity();
    if (!online) {
      throw new ApiError('You appear to be offline. Check your connection.', 'NETWORK_OFFLINE', undefined, true);
    }
  }

  let lastError: ApiError | null = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const abortExternal = () => controller.abort();
    externalSignal?.addEventListener('abort', abortExternal);

    try {
      const data = await executor(controller.signal);
      clearTimeout(timeoutId);
      externalSignal?.removeEventListener('abort', abortExternal);
      networkService.setOnline(true);
      return { data };
    } catch (error) {
      clearTimeout(timeoutId);
      externalSignal?.removeEventListener('abort', abortExternal);

      if (controller.signal.aborted && !externalSignal?.aborted) {
        lastError = new ApiError('Request timed out. Please try again.', 'TIMEOUT', undefined, true);
      } else if (error instanceof ApiError) {
        lastError = error;
      } else if (error instanceof TypeError) {
        networkService.setOnline(false);
        lastError = new ApiError('Network unavailable. Please retry when connected.', 'NETWORK_OFFLINE', undefined, true);
      } else {
        lastError = new ApiError('Something went wrong. Please try again.', 'UNKNOWN', undefined, true);
      }

      if (!lastError.retryable || attempt >= retries) break;
      await delay(retryDelayMs * (attempt + 1));
    }
  }

  throw lastError ?? new ApiError('Request failed', 'UNKNOWN');
}

export async function apiGet<T>(url: string, options?: ApiRequestOptions): Promise<ApiResult<T>> {
  return apiRequest<T>(async (signal) => {
    const res = await fetch(url, { signal });
    if (!res.ok) {
      throw new ApiError(res.statusText || 'Request failed', mapHttpStatusToCode(res.status), res.status);
    }
    return res.json() as Promise<T>;
  }, options);
}
