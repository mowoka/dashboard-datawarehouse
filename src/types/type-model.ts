export interface IParams {
  page: number
  pageSize: number
}

export interface UserModel {
  userId: number
  name: string
  email: string
  role: string
  isActive: boolean
  lastLogin: Date
}

export interface ProductModel {
  id: number
  sku: string
  productName: string
  category: string
}

export interface InventoryBatchModel {
  product: ProductModel
  picIn: Pick<UserModel, 'userId' | 'name' | 'email' | 'role'>
  id: number
  batchId: string
  quantity: number
  remainingQty: number
  entryDate: Date
  status: string
}
