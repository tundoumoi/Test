import { apiClient } from './api';
import { API_CONFIG } from '../config/api';
import { 
  Bill, 
  BillItem,
  Table, 
  Shift, 
  Attendance,
  Product,
  ApiResponse, 
  PaginatedResponse, 
  PaginationParams 
} from '../types';

export class StaffService {
  // Bill Management
  async getBills(params?: PaginationParams & { 
    status?: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
    date?: string;
  }): Promise<PaginatedResponse<Bill>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Bill>>>(
      API_CONFIG.ENDPOINTS.STAFF.BILLS,
      params
    );
    return response.data;
  }

  async getBillById(id: string): Promise<Bill> {
    const response = await apiClient.get<ApiResponse<Bill>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${id}`
    );
    return response.data;
  }

  async createBill(billData: {
    tableId: string;
    customerName?: string;
    customerPhone?: string;
  }): Promise<Bill> {
    const response = await apiClient.post<ApiResponse<Bill>>(
      API_CONFIG.ENDPOINTS.STAFF.BILLS,
      billData
    );
    return response.data;
  }

  async updateBill(id: string, billData: Partial<Bill>): Promise<Bill> {
    const response = await apiClient.put<ApiResponse<Bill>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${id}`,
      billData
    );
    return response.data;
  }

  async completeBill(id: string): Promise<Bill> {
    const response = await apiClient.patch<ApiResponse<Bill>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${id}/complete`
    );
    return response.data;
  }

  async cancelBill(id: string): Promise<Bill> {
    const response = await apiClient.patch<ApiResponse<Bill>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${id}/cancel`
    );
    return response.data;
  }

  // Bill Items Management
  async addBillItem(billId: string, itemData: {
    productId: string;
    quantity: number;
  }): Promise<BillItem> {
    const response = await apiClient.post<ApiResponse<BillItem>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${billId}/items`,
      itemData
    );
    return response.data;
  }

  async updateBillItem(billId: string, itemId: string, itemData: {
    quantity: number;
  }): Promise<BillItem> {
    const response = await apiClient.put<ApiResponse<BillItem>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${billId}/items/${itemId}`,
      itemData
    );
    return response.data;
  }

  async removeBillItem(billId: string, itemId: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(
      `${API_CONFIG.ENDPOINTS.STAFF.BILLS}/${billId}/items/${itemId}`
    );
  }

  // Table Management (Staff View)
  async getTables(status?: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE'): Promise<Table[]> {
    const response = await apiClient.get<ApiResponse<Table[]>>(
      API_CONFIG.ENDPOINTS.STAFF.TABLES,
      { status }
    );
    return response.data;
  }

  async updateTableStatus(tableId: string, status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE'): Promise<Table> {
    const response = await apiClient.patch<ApiResponse<Table>>(
      `${API_CONFIG.ENDPOINTS.STAFF.TABLES}/${tableId}/status`,
      { status }
    );
    return response.data;
  }

  // Work Schedule
  async getSchedule(params?: { 
    startDate?: string; 
    endDate?: string; 
  }): Promise<Shift[]> {
    const response = await apiClient.get<ApiResponse<Shift[]>>(
      API_CONFIG.ENDPOINTS.STAFF.SCHEDULE,
      params
    );
    return response.data;
  }

  async getScheduleById(id: string): Promise<Shift> {
    const response = await apiClient.get<ApiResponse<Shift>>(
      `${API_CONFIG.ENDPOINTS.STAFF.SCHEDULE}/${id}`
    );
    return response.data;
  }

  // Attendance Tracking
  async getAttendance(params?: PaginationParams & { 
    startDate?: string; 
    endDate?: string; 
  }): Promise<PaginatedResponse<Attendance>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Attendance>>>(
      API_CONFIG.ENDPOINTS.STAFF.ATTENDANCE,
      params
    );
    return response.data;
  }

  async checkIn(shiftId: string): Promise<Attendance> {
    const response = await apiClient.post<ApiResponse<Attendance>>(
      `${API_CONFIG.ENDPOINTS.STAFF.ATTENDANCE}/check-in`,
      { shiftId }
    );
    return response.data;
  }

  async checkOut(attendanceId: string): Promise<Attendance> {
    const response = await apiClient.patch<ApiResponse<Attendance>>(
      `${API_CONFIG.ENDPOINTS.STAFF.ATTENDANCE}/${attendanceId}/check-out`
    );
    return response.data;
  }

  async updateAttendance(id: string, notes: string): Promise<Attendance> {
    const response = await apiClient.put<ApiResponse<Attendance>>(
      `${API_CONFIG.ENDPOINTS.STAFF.ATTENDANCE}/${id}`,
      { notes }
    );
    return response.data;
  }

  // Products (for bill items)
  async getProducts(category?: 'FOOD' | 'BEVERAGE' | 'EQUIPMENT' | 'OTHER'): Promise<Product[]> {
    const response = await apiClient.get<ApiResponse<Product[]>>(
      '/staff/products',
      { category, isAvailable: true }
    );
    return response.data;
  }
}

export const staffService = new StaffService();