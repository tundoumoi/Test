import { apiClient } from './api';
import { API_CONFIG } from '../config/api';
import { MockService } from './mockService';
import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  GoogleAuthRequest,
  User,
  ApiResponse 
} from '../types';

const USE_MOCK_DATA = true; // Set to false when you have a real backend

export class AuthService {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    if (USE_MOCK_DATA) {
      const authResponse = await MockService.login(credentials.email, credentials.password);
      apiClient.setToken(authResponse.accessToken);
      localStorage.setItem('refreshToken', authResponse.refreshToken);
      return authResponse;
    }
    
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      API_CONFIG.ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    
    if (response.success) {
      apiClient.setToken(response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    }
    
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    if (USE_MOCK_DATA) {
      const authResponse = await MockService.register(userData);
      apiClient.setToken(authResponse.accessToken);
      localStorage.setItem('refreshToken', authResponse.refreshToken);
      return authResponse;
    }
    
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      API_CONFIG.ENDPOINTS.AUTH.REGISTER,
      userData
    );
    
    if (response.success) {
      apiClient.setToken(response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    }
    
    return response.data;
  }

  async googleAuth(googleData: GoogleAuthRequest): Promise<AuthResponse> {
    if (USE_MOCK_DATA) {
      const authResponse = await MockService.googleAuth(googleData);
      apiClient.setToken(authResponse.accessToken);
      localStorage.setItem('refreshToken', authResponse.refreshToken);
      return authResponse;
    }
    
    const response = await apiClient.post<ApiResponse<AuthResponse>>(
      API_CONFIG.ENDPOINTS.AUTH.GOOGLE_AUTH,
      googleData
    );
    
    if (response.success) {
      apiClient.setToken(response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    }
    
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      if (USE_MOCK_DATA) {
        await MockService.logout();
      } else {
        await apiClient.post<ApiResponse<void>>(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      apiClient.removeToken();
    }
  }

  async forgotPassword(email: string): Promise<void> {
    if (USE_MOCK_DATA) {
      return MockService.forgotPassword(email);
    }
    
    await apiClient.post<ApiResponse<void>>(
      API_CONFIG.ENDPOINTS.AUTH.FORGOT_PASSWORD,
      { email }
    );
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    if (USE_MOCK_DATA) {
      return MockService.resetPassword(token, newPassword);
    }
    
    await apiClient.post<ApiResponse<void>>(
      API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD,
      { token, newPassword }
    );
  }

  async getProfile(): Promise<User> {
    if (USE_MOCK_DATA) {
      const currentUser = this.getCurrentUser();
      if (currentUser) {
        return MockService.getProfile(currentUser.id);
      }
      throw new Error('No current user');
    }
    
    const response = await apiClient.get<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.AUTH.PROFILE
    );
    return response.data;
  }

  async updateProfile(userData: Partial<User>): Promise<User> {
    if (USE_MOCK_DATA) {
      const currentUser = this.getCurrentUser();
      if (currentUser) {
        return MockService.updateProfile(currentUser.id, userData);
      }
      throw new Error('No current user');
    }
    
    const response = await apiClient.put<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.AUTH.PROFILE,
      userData
    );
    return response.data;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  removeCurrentUser(): void {
    localStorage.removeItem('currentUser');
  }

  removeToken(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    apiClient.removeToken();
  }
}

export const authService = new AuthService();