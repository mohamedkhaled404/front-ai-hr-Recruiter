import type { AuthCredentials, RegisterPayload } from '@/features/auth/types/auth.types'

export async function loginUser(credentials: AuthCredentials): Promise<{ success: true }> {
  void credentials
  return { success: true }
}

export async function registerUser(payload: RegisterPayload): Promise<{ success: true }> {
  void payload
  return { success: true }
}
