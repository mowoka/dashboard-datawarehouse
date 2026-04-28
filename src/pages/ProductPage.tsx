import { useState } from 'react'
import { useApiGet } from '../hooks/use-api-get'
import type { IParams, ProductModel } from '../types/type-model'
import { API_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { Breadcrumb } from '../components/Breadcrumb'
import { TableProduct } from '../components/product/Table'
import { PagePagination } from '../components/Pagination'
import { DEFAULT_VALUE_PAGINATION } from '../constant/default-value'

export default function ProductPage() {
  const [pageParams, setPageParams] = useState<IParams>({
    page: 1,
    pageSize: 10,
  })

  const { data: productData, isLoading: isProductLoading } = useApiGet<
    ProductModel[]
  >({
    path: API_PATHS.GETPRODUCTS,
    queryKey: QUERY_KEYS.PRODUCT.list(pageParams.page, pageParams.pageSize),
    params: {
      page: pageParams.page,
      pageSize: pageParams.pageSize,
    },
  })

  const isLoading = isProductLoading
  const products = productData?.data || []

  return (
    <>
      <Breadcrumb
        urls={[{ label: 'Dashboard', path: '/' }]}
        currentPage="Product"
      />
      <TableProduct
        data={products}
        isLoading={isLoading}
        onProductEdit={() => {}}
      />
      {!isLoading && (
        <PagePagination
          currentPage={pageParams.page}
          pagination={productData?.pagination || DEFAULT_VALUE_PAGINATION}
          onPageChange={(page) => setPageParams((prev) => ({ ...prev, page }))}
        />
      )}
    </>
  )
}
