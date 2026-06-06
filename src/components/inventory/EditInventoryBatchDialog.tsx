// TODO : implement this after API edit ready
// import { useEffect } from 'react'
// import {
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
// } from '@mui/material'
// import { yupResolver } from '@hookform/resolvers/yup'
// import { useForm } from 'react-hook-form'

// import FormField from '../FormField'
// import { editInventoryBatchSchema } from '../../constant/edit-inventory-batch-schema'
// import type { InventoryBatchModel } from '../../types/type-model'

// export interface EditInventoryBatchFormValues {
//   batchCode: string
//   sku: string
//   productName: string
//   stock: number
//   expiryDate: string
// }

// interface EditInventoryBatchDialogProps {
//   batch: InventoryBatchModel | null
//   isSubmitting?: boolean
//   onClose: () => void
//   onSubmit: (formValues: EditInventoryBatchFormValues) => void
// }

// export function EditInventoryBatchDialog({
//   batch,
//   isSubmitting = false,
//   onClose,
//   onSubmit,
// }: EditInventoryBatchDialogProps) {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<EditInventoryBatchFormValues>({
//     resolver: yupResolver(editInventoryBatchSchema),
//     defaultValues: {
//       batchCode: '',
//       sku: '',
//       productName: '',
//       stock: 0,
//       expiryDate: '',
//     },
//   })

//   useEffect(() => {
//     if (!batch) {
//       reset({
//         batchCode: '',
//         sku: '',
//         productName: '',
//         stock: 0,
//         expiryDate: '',
//       })
//       return
//     }

//     reset({
//       batchCode: batch.batchCode,
//       sku: batch.sku,
//       productName: batch.productName,
//       stock: batch.stock,
//       expiryDate: batch.expiryDate,
//     })
//   }, [batch, reset])

//   return (
//     <Dialog open={!!batch} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>Edit Inventory Batch</DialogTitle>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <DialogContent
//           sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
//         >
//           <FormField
//             label="Batch Code"
//             error={!!errors.batchCode}
//             helperText={errors.batchCode?.message}
//             inputProps={{ ...register('batchCode') }}
//           />

//           <FormField
//             label="SKU"
//             error={!!errors.sku}
//             helperText={errors.sku?.message}
//             inputProps={{ ...register('sku') }}
//           />

//           <FormField
//             label="Product Name"
//             error={!!errors.productName}
//             helperText={errors.productName?.message}
//             inputProps={{ ...register('productName') }}
//           />

//           <FormField
//             label="Stock"
//             error={!!errors.stock}
//             helperText={errors.stock?.message}
//             inputProps={{
//               ...register('stock', { valueAsNumber: true }),
//               type: 'number',
//             }}
//           />

//           <FormField
//             label="Expiry Date"
//             error={!!errors.expiryDate}
//             helperText={errors.expiryDate?.message}
//             inputProps={{ ...register('expiryDate'), type: 'datetime-local' }}
//           />
//         </DialogContent>

//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button variant="outlined" color="inherit" onClick={onClose}>
//             Cancel
//           </Button>
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             disabled={isSubmitting}
//             loading={isSubmitting}
//           >
//             Save Changes
//           </Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   )
// }
