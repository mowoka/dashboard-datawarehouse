import { useState } from 'react'
import { Breadcrumb } from '../components/Breadcrumb'
import { TableUser } from '../components/user/Table'
import { API_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { useApiGet } from '../hooks/use-api-get'
import type { UserModel } from '../types/type-model'
import { PagePagination } from '../components/Pagination'
import { DEFAULT_VALUE_PAGINATION } from '../constant/default-value'

export default function UserPage() {
  const [pageParams, setPageParams] = useState<{
    page: number
    pageSize: number
  }>({
    page: 1,
    pageSize: 10,
  })

  const { data: userData, isLoading: isUserLoading } = useApiGet<UserModel[]>({
    path: API_PATHS.GETUSERS,
    queryKey: QUERY_KEYS.USER.list(pageParams.page, pageParams.pageSize),
    params: {
      page: pageParams.page,
      pageSize: pageParams.pageSize,
    },
  })

  const isTableLoading = isUserLoading
  const users = userData?.data || []

  return (
    <>
      <Breadcrumb
        urls={[{ label: 'Dashboard', path: '/' }]}
        currentPage="User"
      />
      <TableUser data={users} isLoading={isTableLoading} />
      {!isTableLoading && (
        <PagePagination
          currentPage={pageParams.page}
          pagination={userData?.pagination || DEFAULT_VALUE_PAGINATION}
          onPageChange={(page) => setPageParams((prev) => ({ ...prev, page }))}
        />
      )}
    </>
  )
}
