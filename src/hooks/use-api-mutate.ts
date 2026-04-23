import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { axiosInstance } from '../utils/axiosInstance'
import { type ApiResponse } from './types'
import { handleApiError } from './error-handler'
import type { AxiosRequestConfig } from 'axios'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'
import { useAuthContext } from '../provider/auth/auth-context'

// ! TODO: implement auth token here

export const useApiMutate = <TData, TVariables = unknown>({
  path,
  method = 'post',
  mutationOptions,
  showSnackbarOnError = false,
  entity,
}: {
  path: string
  method?: AxiosRequestConfig['method']
  mutationOptions?: Omit<
    UseMutationOptions<ApiResponse<TData>, Error, TVariables>,
    'mutationFn'
  >
  showSnackbarOnError?: boolean
  // this only used to help build descriptive error message
  // can remove this if backend has consistent error response with descriptive message and status code
  entity?: string
}) => {
  const { token } = useAuthContext()
  const snack = useSnackbarContext()

  const authorizationHeader = token ? { Authorization: `Bearer ${token}` } : {}

  return useMutation<ApiResponse<TData>, Error, TVariables>({
    mutationFn: async (variables) => {
      try {
        const response = await axiosInstance<ApiResponse<TData>>({
          method,
          url: path,
          data: variables,
          headers: { ...authorizationHeader },
        })

        return response.data
      } catch (error) {
        handleApiError({
          error,
          logout: () => {},
          showSnackbarOnError,
          snackError: (message) =>
            snack.showSnackbar({ variant: 'error', message }),
          entity,
        })
      }
    },
    ...mutationOptions,
  })
}
