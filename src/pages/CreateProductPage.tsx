import { yupResolver } from '@hookform/resolvers/yup'
import { useQueryClient } from '@tanstack/react-query'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { Breadcrumb } from '../components/Breadcrumb'
import FormField from '../components/FormField'
import { createProductSchema } from '../constant/create-product-schema'
import { API_PATHS, PAGE_PATHS } from '../constant/paths'
import { QUERY_KEYS } from '../constant/query-keys'
import { useApiMutate } from '../hooks/use-api-mutate'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'

interface CreateProductFormValues {
  sku: string
  productName: string
  category: string
}

export default function CreateProductPage() {
  const snack = useSnackbarContext()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { mutate: submit, isPending } = useApiMutate({
    path: API_PATHS.ADDPRODUCT,
    mutationOptions: {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.PRODUCT.list(1, 10),
        })
        navigate(PAGE_PATHS.PRODUCT)
      },
      onError: async (res) => {
        snack.showSnackbar({
          variant: 'error',
          message: res?.message || 'Failed to create product',
        })
      },
    },
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductFormValues>({
    resolver: yupResolver(createProductSchema),
    defaultValues: {
      sku: '',
      productName: '',
      category: '',
    },
  })

  const onSubmit = (data: CreateProductFormValues) => {
    submit(data)
  }

  return (
    <>
      <Breadcrumb
        urls={[
          { label: 'Dashboard', path: PAGE_PATHS.DASHBOARD },
          { label: 'Product', path: PAGE_PATHS.PRODUCT },
        ]}
        currentPage="Create Product"
      />

      <Card sx={{ mt: 4, maxWidth: 600 }}>
        <CardHeader
          title={<Typography variant="h6">Create Product</Typography>}
        />
        <CardContent>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <FormField
              label="SKU"
              error={!!errors.sku}
              helperText={errors.sku?.message}
              inputProps={{ ...register('sku') }}
            />

            <FormField
              label="Product Name"
              error={!!errors.productName}
              helperText={errors.productName?.message}
              inputProps={{ ...register('productName') }}
            />

            <FormField
              label="Category"
              error={!!errors.category}
              helperText={errors.category?.message}
              inputProps={{ ...register('category') }}
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={isPending}
                loading={isPending}
              >
                Create Product
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                onClick={() => navigate(PAGE_PATHS.PRODUCT)}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </>
  )
}
