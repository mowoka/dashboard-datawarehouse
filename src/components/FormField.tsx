import {
  FormControl,
  FormHelperText,
  InputLabel,
  OutlinedInput,
  type FormControlProps,
  type OutlinedInputProps,
} from '@mui/material'
import { useId } from 'react'

interface FormFieldProps {
  label: string
  helperText?: string
  error?: boolean
  formControlProps?: Omit<FormControlProps, 'error'>
  inputProps?: Omit<OutlinedInputProps, 'label' | 'id' | 'notched'>
}

export default function FormField({
  label,
  helperText,
  error = false,
  formControlProps,
  inputProps,
}: FormFieldProps) {
  const id = useId()

  return (
    <FormControl fullWidth error={error} {...formControlProps}>
      <InputLabel htmlFor={id}>{label}</InputLabel>
      <OutlinedInput id={id} label={label} {...inputProps} />
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  )
}
