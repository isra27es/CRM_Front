export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

// ======================================================
// 🔐 Reset Password Requests (Frontend → Backend)
// ======================================================

export interface ResetPasswordRequest {
  userId: string;
  token: string;
  newPassword: string;
}

export interface ForgotPasswordRequest {
  email: string;
  resetBaseUrl?: string;
}

export interface ChangePasswordRequest {
  newPassword: string;
}
