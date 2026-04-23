import { handleApiError } from './error-handler'
import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import type { ApiResponse } from './types'
import { axiosInstance } from '../utils/axiosInstance'
import { DEFAULT_STALE_TIME } from '../config/query-client'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'
import { useAuthContext } from '../provider/auth/auth-context'

// ! TODO: implement auth token here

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
  const { token } = useAuthContext()
  const snack = useSnackbarContext()

  const authorizationHeader = token ? { Authorization: `Bearer ${token}` } : {}

  return useQuery<ApiResponse<T>>({
    queryKey,
    retry: false,
    queryFn: async () => {
      try {
        const response = await axiosInstance.get<ApiResponse<T>>(path, {
          params,
          headers: {
            ...authorizationHeader,
          },
        })

        return response.data
      } catch (error) {
        handleApiError({
          error,
          logout: () => {},
          showSnackbarOnError: false,
          snackError: (message) =>
            snack.showSnackbar({ variant: 'error', message }),
          entity: undefined,
        })
      }
    },
    staleTime: DEFAULT_STALE_TIME,
    ...queryOptions,
  })
}
