import { API_BASE_URL } from './config'
import type { StandardResponse } from '../types/response'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
}

export const apiRequest = async <T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { method = 'GET', body } = options

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    let detail = `${response.status} ${response.statusText}`
    try {
      const errorBody = await response.json()
      if (errorBody?.detail) detail = errorBody.detail
    } catch {
      // body sin JSON válido, ignoramos
    }
    throw new Error(detail)
  }

  if (response.status === 204) {
    return null as T
  }

  const payload = (await response.json()) as StandardResponse<T>
  return payload.data as T
}
