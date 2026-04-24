import { Pagination } from '@mui/material'
import type { IPagination } from '../hooks/types'

interface IPagePaginationProps {
  pagination: IPagination
  currentPage?: number
  onPageChange: (page: number) => void
}

export const PagePagination = ({
  pagination,
  currentPage = 1,
  onPageChange,
}: IPagePaginationProps) => {
  return (
    <Pagination
      count={pagination.totalPages}
      page={currentPage}
      color="primary"
      size="small"
      shape="rounded"
      onChange={(_, page) => onPageChange(page)}
    />
  )
}
