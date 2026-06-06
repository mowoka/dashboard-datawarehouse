import * as yup from 'yup'

export const editInventoryBatchSchema = yup.object({
  produ: yup.string().required('Batch code is required'),
  sku: yup.string().required('SKU is required'),
  productName: yup.string().required('Product name is required'),
  stock: yup
    .number()
    .typeError('Stock must be a number')
    .integer('Stock must be an integer')
    .min(0, 'Stock cannot be negative')
    .required('Stock is required'),
  expiryDate: yup.string().required('Expiry date is required'),
})
