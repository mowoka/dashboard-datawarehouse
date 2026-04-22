import { handleApiError } from './error-handler'
import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import type { ApiResponse } from './types'
import { axiosInstance } from '../utils/axiosInstance'
import { DEFAULT_STALE_TIME } from '../config/query-client'

// ! TODO: implement auth token here
// ! TODO: implement snackbar error here
export const useApiGet = <T>({
  queryKey,
  params,
  path,
  queryOptions,
}: {
  queryKey: unknown[]
  params: Record<string, unknown>
  path: string
  queryOptions?: Omit<UseQueryOptions<ApiResponse<T>>, 'queryKey' | 'queryFn'>
}) => {
  return useQuery<ApiResponse<T>>({
    queryKey,
    retry: false,
    queryFn: async () => {
      try {
        const response = await axiosInstance.get<ApiResponse<T>>(path, {
          params,
          headers: {
            Authorization: `Bearer token`,
          },
        })

        return response.data
      } catch (error) {
        handleApiError({
          error,
          logout: () => {},
          showSnackbarOnError: false,
          snackError: () => {},
          entity: undefined,
        })
      }
    },
    staleTime: DEFAULT_STALE_TIME,
    ...queryOptions,
  })
}
