import * as z from 'zod';

const newPasswordFields = {
  newPassword: z
    .string()
    .min(1, 'New Password is required')
    .min(8, 'New Password must be at least 8 characters long')
    .max(64, 'New Password must be at most 64 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your new password'),
};

const passwordsMatch = ({
  newPassword,
  confirmPassword,
}: {
  newPassword: string;
  confirmPassword: string;
}) => newPassword === confirmPassword;

const mismatch = {
  path: ['confirmPassword'],
  error: 'Passwords do not match',
};

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Password is required'),
    ...newPasswordFields,
  })
  .refine(passwordsMatch, mismatch);

export const setPasswordSchema = z
  .object(newPasswordFields)
  .refine(passwordsMatch, mismatch);

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type SetPasswordInput = z.infer<typeof setPasswordSchema>;
