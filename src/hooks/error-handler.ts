import { HttpStatusCode, isAxiosError } from 'axios'
import type { ApiErrorResponse } from './types'

export const FALLBACK_ERROR_MESSAGE =
  'Something went wrong on our end. Please contact support for further assistance.'

export interface HandleApiErrorOptions {
  error: unknown
  logout: VoidFunction
  showSnackbarOnError: boolean
  snackError: (message: string) => void
  // this only used to help build descriptive error message
  // can remove this if backend has consistent error response with descriptive message and status code
  entity?: string
}

export function buildErrorMessage(
  status: number,
  apiMessage: string | undefined,
  entity: string | undefined
): string {
  if (
    apiMessage &&
    status != HttpStatusCode.NotFound && // use custom message for 404 to provide more descriptive message
    status !== HttpStatusCode.InternalServerError // avoid showing server error, to prevent sensitive information leak
  ) {
    return apiMessage
  }

  switch (status) {
    case HttpStatusCode.BadRequest:
      return 'We couldn’t process your request. Please check your input and try again.'
    case HttpStatusCode.Forbidden:
      return 'You don’t have permission to perform this action.'
    case HttpStatusCode.NotFound:
      return entity
        ? `We couldn’t find the requested ${entity}. It may have been removed or is no longer available.`
        : `The requested resource could not be found.`
    case HttpStatusCode.Conflict:
      return 'This action could not be completed due to a conflict with existing data.'
    case HttpStatusCode.UnprocessableEntity:
      return 'We couldn’t process the submitted data. Please review and try again.'
    default:
      return FALLBACK_ERROR_MESSAGE
  }
}

export function handleApiError({
  error,
  logout,
  showSnackbarOnError,
  snackError,
  entity,
}: HandleApiErrorOptions): never {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status
    const apiMessage = error.response?.data?.message

    if (status === HttpStatusCode.Unauthorized) {
      logout()
      throw error
    }

    const errorMessage =
      status !== undefined
        ? buildErrorMessage(status, apiMessage, entity)
        : FALLBACK_ERROR_MESSAGE

    if (showSnackbarOnError) {
      snackError(errorMessage)
    }

    throw new Error(errorMessage)
  }

  throw error
}
