import { useState } from 'react'
// import { useQueryClient } from '@tanstack/react-query'

import { Breadcrumb } from '../components/Breadcrumb'
import { PagePagination } from '../components/Pagination'
import { TableInventoryBatch } from '../components/inventory/Table'
import { DEFAULT_VALUE_PAGINATION } from '../constant/default-value'
import { API_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { useApiGet } from '../hooks/use-api-get'
// import { useApiMutate } from '../hooks/use-api-mutate'
import type { IParams, InventoryBatchModel } from '../types/type-model'
// import { useSnackbarContext } from '../provider/snackbar/snackbar-context'

export default function InventoryPage() {
  // const snack = useSnackbarContext()
  // const queryClient = useQueryClient()

  const [pageParams, setPageParams] = useState<IParams>({
    page: 1,
    pageSize: 10,
  })

  // const [editBatchPayload, setEditBatchPayload] =
  //   useState<InventoryBatchModel | null>(null)

  // TODO : implement this after API edit ready
  // const { mutate: submitEditBatch, isPending: isEditSubmitting } = useApiMutate(
  //   {
  //     path: `${API_PATHS.EDITINVENTORYBATCH}/${editBatchPayload?.id}`,
  //     method: 'patch',
  //     mutationOptions: {
  //       onSuccess: async () => {
  //         await queryClient.invalidateQueries({
  //           queryKey: QUERY_KEYS.INVENTORY_BATCH.list(
  //             pageParams.page,
  //             pageParams.pageSize
  //           ),
  //         })
  //         setEditBatchPayload(null)
  //       },
  //       onError: async (res) => {
  //         snack.showSnackbar({
  //           variant: 'error',
  //           message: res?.message || 'Failed to update inventory batch',
  //         })
  //       },
  //     },
  //   }
  // )

  const { data: inventoryBatchData, isLoading: isInventoryBatchLoading } =
    useApiGet<InventoryBatchModel[]>({
      path: API_PATHS.GETINVENTORYBATCHES,
      queryKey: QUERY_KEYS.INVENTORY_BATCH.list(
        pageParams.page,
        pageParams.pageSize
      ),
      params: {
        page: pageParams.page,
        pageSize: pageParams.pageSize,
      },
    })

  const inventoryBatches = inventoryBatchData?.data || []
  const isTableLoading = isInventoryBatchLoading

  // const onCloseEditModal = () => {
  //   setEditBatchPayload(null)
  // }

  // const onSubmitEditBatch = (formValues: EditInventoryBatchFormValues) => {
  //   if (!editBatchPayload) return

  //   submitEditBatch(formValues)
  // }

  return (
    <>
      <Breadcrumb
        urls={[{ label: 'Dashboard', path: '/' }]}
        currentPage="Inventory Batch"
      />

      <TableInventoryBatch
        data={inventoryBatches}
        isLoading={isTableLoading}
        onInventoryBatchEdit={() => {}}
      />

      {!isTableLoading && (
        <PagePagination
          currentPage={pageParams.page}
          pagination={
            inventoryBatchData?.pagination || DEFAULT_VALUE_PAGINATION
          }
          onPageChange={(page) => setPageParams((prev) => ({ ...prev, page }))}
        />
      )}

      {/* <EditInventoryBatchDialog
        batch={editBatchPayload}
        isSubmitting={isEditSubmitting}
        onClose={onCloseEditModal}
        onSubmit={onSubmitEditBatch}
      /> */}
    </>
  )
}
