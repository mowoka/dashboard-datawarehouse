import { useState } from 'react'
import { Breadcrumb } from '../components/Breadcrumb'
import { TableUser } from '../components/user/Table'
import { API_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { useApiGet } from '../hooks/use-api-get'
import type { UserModel } from '../types/type-model'
import { PagePagination } from '../components/Pagination'
import { DEFAULT_VALUE_PAGINATION } from '../constant/default-value'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useApiMutate } from '../hooks/use-api-mutate'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'
import { useQueryClient } from '@tanstack/react-query'
import {
  EditUserDialog,
  type EditUserSubmitValues,
} from '../components/user/EditUserDialog'

export default function UserPage() {
  const navigate = useNavigate()
  const snack = useSnackbarContext()
  const queryClient = useQueryClient()

  const [pageParams, setPageParams] = useState<{
    page: number
    pageSize: number
  }>({
    page: 1,
    pageSize: 10,
  })

  const [editUserPayload, setEditUserPayload] = useState<UserModel | null>(null)

  const { mutate: submitEditUser, isPending: isEditSubmitting } = useApiMutate({
    path: `${API_PATHS.EDITUSER}/${editUserPayload?.userId}`,
    method: 'put',
    mutationOptions: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.USER.list(pageParams.page, pageParams.pageSize),
        })
        setEditUserPayload(null)
      },
      onError: async (res) => {
        snack.showSnackbar({
          variant: 'error',
          message: res?.message || 'Failed to update user',
        })
      },
    },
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

  const onCloseEditModal = () => {
    setEditUserPayload(null)
  }

  const onSubmitEditUser = (formValues: EditUserSubmitValues) => {
    if (!editUserPayload) return

    console.log({ formValues })
    const data = {
      name: formValues.name,
      role: formValues.role,
      isActive: formValues.isActive,
      password: '',
    }

    if (formValues.password) {
      data.password = formValues.password
    }

    submitEditUser(data)
  }

  return (
    <>
      <Breadcrumb
        urls={[{ label: 'Dashboard', path: '/' }]}
        currentPage="User"
      />
      <Button
        variant="outlined"
        color="primary"
        sx={{ mt: 4 }}
        onClick={() => navigate('/user/create')}
      >
        + Add User
      </Button>
      <TableUser
        data={users}
        isLoading={isTableLoading}
        onUserEdit={(user) => setEditUserPayload(user)}
      />
      {!isTableLoading && (
        <PagePagination
          currentPage={pageParams.page}
          pagination={userData?.pagination || DEFAULT_VALUE_PAGINATION}
          onPageChange={(page) => setPageParams((prev) => ({ ...prev, page }))}
        />
      )}

      <EditUserDialog
        user={editUserPayload}
        isSubmitting={isEditSubmitting}
        onClose={onCloseEditModal}
        onSubmit={onSubmitEditUser}
      />
    </>
  )
}
