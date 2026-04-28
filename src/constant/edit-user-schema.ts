import * as yup from 'yup'

export const editUserSchema = yup.object({
  name: yup.string().required('Name is required'),
  role: yup.string().required('Role is required'),
  isActive: yup.boolean().required(),
  password: yup
    .string()
    .transform((value) => (value === '' ? undefined : value))
    .notRequired()
    .min(6, 'Password must be at least 6 characters'),
  confirmPassword: yup.string().when('password', {
    is: (password: string | undefined) => !!password,
    then: (schema) =>
      schema
        .required('Confirm password is required')
        .oneOf([yup.ref('password')], 'Confirm password must match password'),
    otherwise: (schema) => schema.notRequired(),
  }),
})
