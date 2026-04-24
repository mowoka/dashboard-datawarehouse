export interface IPagination {
  pageNumber: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  pagination?: IPagination
}

export interface ApiErrorResponse {
  success: boolean
  message: string
}
