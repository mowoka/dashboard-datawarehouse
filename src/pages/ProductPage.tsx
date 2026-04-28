import { useState } from 'react'
import { useApiGet } from '../hooks/use-api-get'
import type { IParams, ProductModel } from '../types/type-model'
import { API_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { Breadcrumb } from '../components/Breadcrumb'
import { TableProduct } from '../components/product/Table'
import { PagePagination } from '../components/Pagination'
import { DEFAULT_VALUE_PAGINATION } from '../constant/default-value'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { PAGE_PATHS } from '../constant/paths'

export default function ProductPage() {
  const navigate = useNavigate()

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
      <Button
        variant="outlined"
        color="primary"
        sx={{ mt: 4 }}
        onClick={() => navigate(PAGE_PATHS.CREATE_PRODUCT)}
      >
        + Add Product
      </Button>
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
