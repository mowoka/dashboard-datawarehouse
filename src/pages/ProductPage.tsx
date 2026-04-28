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
import { useApiMutate } from '../hooks/use-api-mutate'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'
import { useQueryClient } from '@tanstack/react-query'
import {
  EditProductDialog,
  type EditProductFormValues,
} from '../components/product/EditProductDialog'

export default function ProductPage() {
  const navigate = useNavigate()
  const snack = useSnackbarContext()
  const queryClient = useQueryClient()

  const [pageParams, setPageParams] = useState<IParams>({
    page: 1,
    pageSize: 10,
  })
  const [editProductPayload, setEditProductPayload] =
    useState<ProductModel | null>(null)

  const { mutate: submitEditProduct, isPending: isEditSubmitting } =
    useApiMutate({
      path: `${API_PATHS.EDITPRODUCT}/${editProductPayload?.id}`,
      method: 'patch',
      mutationOptions: {
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.PRODUCT.list(
              pageParams.page,
              pageParams.pageSize
            ),
          })
          setEditProductPayload(null)
        },
        onError: async (res) => {
          snack.showSnackbar({
            variant: 'error',
            message: res?.message || 'Failed to update product',
          })
        },
      },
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

  const onCloseEditModal = () => {
    setEditProductPayload(null)
  }

  const onSubmitEditProduct = (formValues: EditProductFormValues) => {
    if (!editProductPayload) return

    submitEditProduct(formValues)
  }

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
        onProductEdit={(product) => setEditProductPayload(product)}
      />
      {!isLoading && (
        <PagePagination
          currentPage={pageParams.page}
          pagination={productData?.pagination || DEFAULT_VALUE_PAGINATION}
          onPageChange={(page) => setPageParams((prev) => ({ ...prev, page }))}
        />
      )}

      <EditProductDialog
        product={editProductPayload}
        isSubmitting={isEditSubmitting}
        onClose={onCloseEditModal}
        onSubmit={onSubmitEditProduct}
      />
    </>
  )
}
