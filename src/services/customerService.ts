import { apiClient } from './api';
import { API_CONFIG } from '../config/api';
import { MockService } from './mockService';
import { 
  Club, 
  Table, 
  Staff, 
  Shift, 
  Promotion, 
  Product,
  User,
  ApiResponse, 
  PaginatedResponse, 
  PaginationParams 
} from '../types';

const USE_MOCK_DATA = true; // Set to false when you have a real backend

export class CustomerService {
  // Club Management
  async getClubs(params?: PaginationParams): Promise<PaginatedResponse<Club>> {
    if (USE_MOCK_DATA) {
      return MockService.getClubs(params);
    }
    
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Club>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.CLUBS,
      params
    );
    return response.data;
  }

  async createClub(clubData: Omit<Club, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>): Promise<Club> {
    if (USE_MOCK_DATA) {
      return MockService.createClub(clubData);
    }
    
    const response = await apiClient.post<ApiResponse<Club>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.CLUBS,
      clubData
    );
    return response.data;
  }

  async updateClub(id: string, clubData: Partial<Club>): Promise<Club> {
    if (USE_MOCK_DATA) {
      return MockService.updateClub(id, clubData);
    }
    
    const response = await apiClient.put<ApiResponse<Club>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.CLUBS}/${id}`,
      clubData
    );
    return response.data;
  }

  async deleteClub(id: string): Promise<void> {
    if (USE_MOCK_DATA) {
      return MockService.deleteClub(id);
    }
    
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.CLUBS}/${id}`
    );
  }

  // Table Management
  async getTables(clubId?: string, params?: PaginationParams): Promise<PaginatedResponse<Table>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Table>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.TABLES,
      { clubId, ...params }
    );
    return response.data;
  }

  async createTable(tableData: Omit<Table, 'id' | 'createdAt' | 'updatedAt'>): Promise<Table> {
    const response = await apiClient.post<ApiResponse<Table>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.TABLES,
      tableData
    );
    return response.data;
  }

  async updateTable(id: string, tableData: Partial<Table>): Promise<Table> {
    const response = await apiClient.put<ApiResponse<Table>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.TABLES}/${id}`,
      tableData
    );
    return response.data;
  }

  async deleteTable(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.TABLES}/${id}`
    );
  }

  // Staff Management
  async getStaff(clubId?: string, params?: PaginationParams): Promise<PaginatedResponse<Staff>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Staff>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.STAFF,
      { clubId, ...params }
    );
    return response.data;
  }

  async createStaff(staffData: Omit<Staff, 'id' | 'user'>): Promise<Staff> {
    const response = await apiClient.post<ApiResponse<Staff>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.STAFF,
      staffData
    );
    return response.data;
  }

  async updateStaff(id: string, staffData: Partial<Staff>): Promise<Staff> {
    const response = await apiClient.put<ApiResponse<Staff>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.STAFF}/${id}`,
      staffData
    );
    return response.data;
  }

  async deleteStaff(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.STAFF}/${id}`
    );
  }

  // Staff Account Management
  async getStaffAccounts(clubId?: string, params?: PaginationParams): Promise<PaginatedResponse<User>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<User>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.STAFF_ACCOUNTS,
      { clubId, ...params }
    );
    return response.data;
  }

  async createStaffAccount(accountData: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    clubId: string;
    position: string;
    salary: number;
  }): Promise<User> {
    const response = await apiClient.post<ApiResponse<User>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.STAFF_ACCOUNTS,
      accountData
    );
    return response.data;
  }

  async updateStaffAccount(id: string, accountData: Partial<User>): Promise<User> {
    const response = await apiClient.put<ApiResponse<User>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.STAFF_ACCOUNTS}/${id}`,
      accountData
    );
    return response.data;
  }

  async deleteStaffAccount(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.STAFF_ACCOUNTS}/${id}`
    );
  }

  // Shift Management
  async getShifts(clubId?: string, params?: PaginationParams & { date?: string }): Promise<PaginatedResponse<Shift>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Shift>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.SHIFTS,
      { clubId, ...params }
    );
    return response.data;
  }

  async createShift(shiftData: Omit<Shift, 'id' | 'staff'>): Promise<Shift> {
    const response = await apiClient.post<ApiResponse<Shift>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.SHIFTS,
      shiftData
    );
    return response.data;
  }

  async updateShift(id: string, shiftData: Partial<Shift>): Promise<Shift> {
    const response = await apiClient.put<ApiResponse<Shift>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.SHIFTS}/${id}`,
      shiftData
    );
    return response.data;
  }

  async deleteShift(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.SHIFTS}/${id}`
    );
  }

  // Promotion Management
  async getPromotions(clubId?: string, params?: PaginationParams): Promise<PaginatedResponse<Promotion>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Promotion>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.PROMOTIONS,
      { clubId, ...params }
    );
    return response.data;
  }

  async createPromotion(promotionData: Omit<Promotion, 'id'>): Promise<Promotion> {
    const response = await apiClient.post<ApiResponse<Promotion>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.PROMOTIONS,
      promotionData
    );
    return response.data;
  }

  async updatePromotion(id: string, promotionData: Partial<Promotion>): Promise<Promotion> {
    const response = await apiClient.put<ApiResponse<Promotion>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.PROMOTIONS}/${id}`,
      promotionData
    );
    return response.data;
  }

  async deletePromotion(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.PROMOTIONS}/${id}`
    );
  }

  // Product Management
  async getProducts(clubId?: string, params?: PaginationParams): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Product>>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.PRODUCTS,
      { clubId, ...params }
    );
    return response.data;
  }

  async createProduct(productData: Omit<Product, 'id'>): Promise<Product> {
    const response = await apiClient.post<ApiResponse<Product>>(
      API_CONFIG.ENDPOINTS.CUSTOMER.PRODUCTS,
      productData
    );
    return response.data;
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
    const response = await apiClient.put<ApiResponse<Product>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.PRODUCTS}/${id}`,
      productData
    );
    return response.data;
  }

  async deleteProduct(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.CUSTOMER.PRODUCTS}/${id}`
    );
  }
}

export const customerService = new CustomerService();