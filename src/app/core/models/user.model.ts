export interface User {
  id?: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt?: string;
  updatedAt?: string;
}

export enum UserRole {
  User = 'user',
  Admin = 'admin',
  Moderator = 'moderator',
}

export enum UserStatus {
  Active = 'active',
  Inactive = 'inactive',
}

export interface UserCreateDto {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface UserUpdateDto {
  name?: string;
  email?: string;
  role?: UserRole;
  status?: UserStatus;
}

export interface ResetPasswordRequest {
  userId: string;
  token: string;
  newPassword: string;
}
