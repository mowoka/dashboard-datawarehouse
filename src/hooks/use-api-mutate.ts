import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { axiosInstance } from '../utils/axiosInstance'
import { type ApiResponse } from './types'
import { handleApiError } from './error-handler'
import type { AxiosRequestConfig } from 'axios'

// ! TODO: implement auth token here
// ! TODO : implement snackbar error here

export const useApiMutate = <TData, TVariables = unknown>({
  path,
  method = 'post',
  mutationOptions,
  showSnackbarOnError = true,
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
  return useMutation<ApiResponse<TData>, Error, TVariables>({
    mutationFn: async (variables) => {
      try {
        const response = await axiosInstance<ApiResponse<TData>>({
          method,
          url: path,
          data: variables,
          headers: { Authorization: `Bearer token` },
        })

        return response.data
      } catch (error) {
        handleApiError({
          error,
          logout: () => {},
          showSnackbarOnError: false,
          snackError: () => {},
          entity,
        })
      }
    },
    ...mutationOptions,
  })
}
