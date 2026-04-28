import { useEffect } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'

import { editProductSchema } from '../../constant/edit-product-schema'
import type { ProductModel } from '../../types/type-model'
import FormField from '../FormField'

export interface EditProductFormValues {
  sku: string
  productName: string
  category: string
}

interface EditProductDialogProps {
  product: ProductModel | null
  isSubmitting?: boolean
  onClose: () => void
  onSubmit: (formValues: EditProductFormValues) => void
}

export function EditProductDialog({
  product,
  isSubmitting = false,
  onClose,
  onSubmit,
}: EditProductDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditProductFormValues>({
    resolver: yupResolver(editProductSchema),
    defaultValues: {
      sku: '',
      productName: '',
      category: '',
    },
  })

  useEffect(() => {
    if (!product) {
      reset({
        sku: '',
        productName: '',
        category: '',
      })
      return
    }

    reset({
      sku: product.sku,
      productName: product.productName,
      category: product.category,
    })
  }, [product, reset])

  return (
    <Dialog open={!!product} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Product</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent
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
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            Save Changes
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
