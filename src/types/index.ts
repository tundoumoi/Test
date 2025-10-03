// TypeScript interfaces for the billiards management system

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'CUSTOMER' | 'STAFF';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'CUSTOMER' | 'STAFF';
}

export interface GoogleAuthRequest {
  googleToken: string;
  role?: 'CUSTOMER' | 'STAFF';
}

export interface Club {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

export interface Table {
  id: string;
  number: string;
  clubId: string;
  type: 'POOL' | 'SNOOKER' | 'CAROM';
  hourlyRate: number;
  status: 'AVAILABLE' | 'OCCUPIED' | 'MAINTENANCE';
  createdAt: string;
  updatedAt: string;
}

export interface Staff {
  id: string;
  userId: string;
  clubId: string;
  position: string;
  salary: number;
  hireDate: string;
  isActive: boolean;
  user: User;
}

export interface Shift {
  id: string;
  clubId: string;
  staffId: string;
  startTime: string;
  endTime: string;
  date: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  staff: Staff;
}

export interface Promotion {
  id: string;
  clubId: string;
  title: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED_AMOUNT';
  discountValue: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface Product {
  id: string;
  clubId: string;
  name: string;
  description?: string;
  price: number;
  category: 'FOOD' | 'BEVERAGE' | 'EQUIPMENT' | 'OTHER';
  stock: number;
  isAvailable: boolean;
}

export interface Bill {
  id: string;
  clubId: string;
  tableId: string;
  staffId: string;
  customerName?: string;
  customerPhone?: string;
  startTime: string;
  endTime?: string;
  hourlyRate: number;
  totalHours: number;
  tableAmount: number;
  productAmount: number;
  discountAmount: number;
  totalAmount: number;
  status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  items: BillItem[];
  table: Table;
  staff: Staff;
}

export interface BillItem {
  id: string;
  billId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product: Product;
}

export interface Attendance {
  id: string;
  staffId: string;
  shiftId: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: 'PENDING' | 'CHECKED_IN' | 'CHECKED_OUT' | 'ABSENT';
  notes?: string;
  staff: Staff;
  shift: Shift;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;
}

export interface PaginationParams {
  page: number;
  size: number;
  sort?: string;
  direction?: 'ASC' | 'DESC';
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  timestamp: string;
}