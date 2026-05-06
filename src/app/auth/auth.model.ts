export interface LoginRequest {
  userEmail: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  message: string;
}
