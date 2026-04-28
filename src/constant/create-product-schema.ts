import * as yup from 'yup'

export const createProductSchema = yup.object({
  sku: yup.string().required('SKU is required'),
  productName: yup.string().required('Product name is required'),
  category: yup.string().required('Category is required'),
})
