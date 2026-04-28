import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Switch,
} from '@mui/material'
import { yupResolver } from '@hookform/resolvers/yup'

import FormField from '../FormField'
import { USER_ROLES } from '../../constant/global'
import type { UserModel } from '../../types/type-model'
import { editUserSchema } from '../../constant/edit-user-schema'

export interface EditUserFormValues {
  name: string
  role: string
  isActive: boolean
  password: string | null | undefined
  confirmPassword: string | undefined
}

export interface EditUserSubmitValues {
  name: string
  role: string
  isActive: boolean
  password?: string | null
  confirmPassword?: string
}

interface EditUserDialogProps {
  user: UserModel | null
  isSubmitting?: boolean
  onClose: () => void
  onSubmit: (formValues: EditUserSubmitValues) => void
}

export function EditUserDialog({
  user,
  isSubmitting = false,
  onClose,
  onSubmit,
}: EditUserDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditUserFormValues, unknown, EditUserSubmitValues>({
    resolver: yupResolver(editUserSchema),
    defaultValues: {
      name: '',
      role: '',
      isActive: true,
      password: '',
      confirmPassword: '',
    },
  })

  useEffect(() => {
    if (!user) {
      reset({
        name: '',
        role: '',
        isActive: true,
        password: '',
        confirmPassword: '',
      })
      return
    }

    reset({
      name: user.name,
      role: user.role,
      isActive: user.isActive,
      password: '',
      confirmPassword: '',
    })
  }, [user, reset])

  return (
    <Dialog open={!!user} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit User</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <FormField
            label="Name"
            error={!!errors.name}
            helperText={errors.name?.message}
            inputProps={{ ...register('name') }}
          />

          <Controller
            name="role"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.role}>
                <InputLabel id="edit-role-label">Role</InputLabel>
                <Select labelId="edit-role-label" label="Role" {...field}>
                  {USER_ROLES.map((role) => (
                    <MenuItem key={role.value} value={role.value}>
                      {role.label}
                    </MenuItem>
                  ))}
                </Select>
                {errors.role && (
                  <FormHelperText>{errors.role.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />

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

          <FormField
            label="Password"
            error={!!errors.password}
            helperText={errors.password?.message}
            inputProps={{ ...register('password'), type: 'password' }}
          />

          <FormField
            label="Confirm Password"
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            inputProps={{ ...register('confirmPassword'), type: 'password' }}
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
