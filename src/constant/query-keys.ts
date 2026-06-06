export const QUERY_KEYS = {
  PROFILE: {
    base: () => ['profile'],
  },
  USER: {
    list: (page: number, pageSize: number) => ['users', page, pageSize],
  },
  PRODUCT: {
    list: (page: number, pageSize: number) => ['products', page, pageSize],
  },
  INVENTORY_BATCH: {
    list: (page: number, pageSize: number) => [
      'inventory-batches',
      page,
      pageSize,
    ],
  },
}
