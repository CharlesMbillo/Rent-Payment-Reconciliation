export interface Property {
  id: string;
  name: string;
  label: string;
  totalUnits: number;
  floors: Floor[];
}

export interface Floor {
  id: string;
  number: number;
  units: Unit[];
}

export interface Unit {
  id: string;
  roomNumber: string;
  type: 'Residential' | 'Shop';
  rent: number;
  status: 'Paid' | 'Overdue' | 'Partial' | 'Vacant';
  tenant?: Tenant;
  floor: number;
  lastPayment?: Payment;
  dueDate: string;
}

export interface Tenant {
  id: string;
  name: string;
  phone: string;
  email: string;
  idNumber: string;
  depositAmount: number;
  moveInDate: string;
  profileImage?: string;
  idFront?: string;
  idBack?: string;
  signature?: string;
  kycStatus: 'Pending' | 'Verified' | 'Rejected';
}

export interface Payment {
  id: string;
  tenantId: string;
  unitId: string;
  amount: number;
  dueAmount: number;
  paymentDate: string;
  dueDate: string;
  status: 'Paid' | 'Partial' | 'Overdue';
  transactionRef: string;
  paymentMethod: 'M-Pesa' | 'Bank Transfer' | 'Cash' | 'Jenga PGW';
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  description: string;
  timestamp: string;
  entityType: 'Tenant' | 'Payment' | 'Unit' | 'System';
  entityId?: string;
}

export interface ConnectionStatus {
  isLive: boolean;
  lastUpdate: string;
  mode: 'Live IPN Feed' | 'Demo Mode';
}

export type UserRole = 'Admin' | 'Manager' | 'Accountant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}