export interface Pagination {
  pageNumber: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
  pagination?: Pagination
}

export interface ApiErrorResponse {
  success: boolean
  message: string
}
