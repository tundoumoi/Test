import { apiClient } from './api';
import { API_CONFIG } from '../config/api';
import { 
  User, 
  Club, 
  ApiResponse, 
  PaginatedResponse, 
  PaginationParams 
} from '../types';

export class AdminService {
  // Customer Management
  async getCustomers(params?: PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<User>>>(
      API_CONFIG.ENDPOINTS.ADMIN.CUSTOMERS,
      params
    );
    return response.data;
  }

  async getCustomerById(id: string): Promise<User> {
    const response = await apiClient.get<ApiResponse<User>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.CUSTOMERS}/${id}`
    );
    return response.data;
  }

  async updateCustomerStatus(id: string, isActive: boolean): Promise<User> {
    const response = await apiClient.patch<ApiResponse<User>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.CUSTOMERS}/${id}/status`,
      { isActive }
    );
    return response.data;
  }

  async deleteCustomer(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.CUSTOMERS}/${id}`
    );
  }

  // Admin Management
  async getAdmins(params?: PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<User>>>(
      API_CONFIG.ENDPOINTS.ADMIN.ADMINS,
      params
    );
    return response.data;
  }

  async createAdmin(adminData: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
  }): Promise<User> {
    const response = await apiClient.post<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.ADMIN.ADMINS,
      adminData
    );
    return response.data;
  }

  async updateAdmin(id: string, adminData: Partial<User>): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.ADMINS}/${id}`,
      adminData
    );
    return response.data;
  }

  async deleteAdmin(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.ADMINS}/${id}`
    );
  }

  // Statistics
  async getStatistics(): Promise<{
    totalCustomers: number;
    totalAdmins: number;
    totalClubs: number;
    activeClubs: number;
    monthlyRevenue: number;
    monthlyGrowth: number;
  }> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.ADMIN.STATISTICS
    );
    return response.data;
  }

  // Customer's clubs (for admin view)
  async getCustomerClubs(customerId: string): Promise<Club[]> {
    const response = await apiClient.get<ApiResponse<Club[]>>(
      `${API_CONFIG.ENDPOINTS.ADMIN.CUSTOMERS}/${customerId}/clubs`
    );
    return response.data;
  }
}

export const adminService = new AdminService();