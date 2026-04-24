import { Controller, useForm } from 'react-hook-form'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  Typography,
} from '@mui/material'
import { yupResolver } from '@hookform/resolvers/yup'

import { Breadcrumb } from '../components/Breadcrumb'
import FormField from '../components/FormField'
import { DEFAULT_PASSWORD, USER_ROLES } from '../constant/global'
import { API_PATHS, PAGE_PATHS } from '../constant/paths'
import { createUserSchema } from '../constant/create-user-schema'
import { useApiMutate } from '../hooks/use-api-mutate'
import { useSnackbarContext } from '../provider/snackbar/snackbar-context'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEYS } from '../constant/query-keys'
import { useNavigate } from 'react-router-dom'

interface CreateUserFormValues {
  name: string
  email: string
  password: string
  role: string
  isActive: boolean
}

export default function CreateUserPage() {
  const snack = useSnackbarContext()
  const queryClient = useQueryClient()
  const navigation = useNavigate()

  const { mutate: submit, isPending } = useApiMutate({
    path: API_PATHS.ADDUSER,
    mutationOptions: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.USER.list(1, 10),
        })
        navigation(-1)
      },
      onError: async (res) => {
        snack.showSnackbar({
          variant: 'error',
          message: res?.message || 'Failed to create user',
        })
      },
    },
  })

  const {
    register,
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormValues>({
    resolver: yupResolver(createUserSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      role: '',
      isActive: true,
    },
  })

  const passwordValue = watch('password')
  const isAutoFilled = passwordValue === DEFAULT_PASSWORD

  const handleAutoFillPassword = (checked: boolean) => {
    setValue('password', checked ? DEFAULT_PASSWORD : '', {
      shouldValidate: true,
    })
  }

  const onSubmit = (data: CreateUserFormValues) => {
    submit(data)
  }

  return (
    <>
      <Breadcrumb
        urls={[
          { label: 'Dashboard', path: PAGE_PATHS.DASHBOARD },
          { label: 'User', path: PAGE_PATHS.USER },
        ]}
        currentPage="Create User"
      />

      <Card sx={{ mt: 4, maxWidth: 600 }}>
        <CardHeader title={<Typography variant="h6">Create User</Typography>} />
        <CardContent>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            {/* Name */}
            <FormField
              label="Name"
              error={!!errors.name}
              helperText={errors.name?.message}
              inputProps={{ ...register('name') }}
            />

            {/* Email */}
            <FormField
              label="Email"
              error={!!errors.email}
              helperText={errors.email?.message}
              inputProps={{ ...register('email'), type: 'email' }}
            />

            {/* Password */}
            <FormField
              label="Password"
              error={!!errors.password}
              helperText={errors.password?.message}
              inputProps={{ ...register('password'), type: 'password' }}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={isAutoFilled}
                  onChange={(e) => handleAutoFillPassword(e.target.checked)}
                />
              }
              label={`Auto-fill password with default (${DEFAULT_PASSWORD})`}
            />

            {/* Role */}
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <FormControl fullWidth error={!!errors.role}>
                  <InputLabel id="role-label">Role</InputLabel>
                  <Select labelId="role-label" label="Role" {...field}>
                    {USER_ROLES.map((r) => (
                      <MenuItem key={r.value} value={r.value}>
                        {r.label}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.role && (
                    <FormHelperText>{errors.role.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />

            {/* isActive */}
            <Controller
              name="isActive"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Switch
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  }
                  label={field.value ? 'Active' : 'Not Active'}
                />
              )}
            />

            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={isPending}
                loading={isPending}
              >
                Create User
              </Button>
              <Button variant="outlined" color="inherit" href={PAGE_PATHS.USER}>
                Cancel
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </>
  )
}
