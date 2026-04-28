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
}
