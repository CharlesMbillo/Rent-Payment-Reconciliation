// Mock data generator for the dashboard
import { Property, Unit, Tenant, Transaction, AuditLog, PaymentStatus } from '../types';

// Properties A-H with specified unit counts
export const properties: Property[] = [
  { id: 'prop-a', name: 'Property A', code: 'A', totalUnits: 224 },
  { id: 'prop-b', name: 'Property B', code: 'B', totalUnits: 200 },
  { id: 'prop-c', name: 'Property C', code: 'C', totalUnits: 180 },
  { id: 'prop-d', name: 'Property D', code: 'D', totalUnits: 200 },
  { id: 'prop-e', name: 'Property E', code: 'E', totalUnits: 200 },
  { id: 'prop-f', name: 'Property F', code: 'F', totalUnits: 190 },
  { id: 'prop-g', name: 'Property G', code: 'G', totalUnits: 200 },
  { id: 'prop-h', name: 'Property H', code: 'H', totalUnits: 74 },
];

// Generate units for a property
function generateUnits(property: Property): Unit[] {
  const units: Unit[] = [];
  const unitsPerFloor = 28;
  const totalFloors = Math.ceil(property.totalUnits / unitsPerFloor);
  
  for (let floor = 0; floor < totalFloors; floor++) {
    const floorName = floor === 0 ? 'Ground' : `Floor ${floor}`;
    const unitsOnThisFloor = Math.min(unitsPerFloor, property.totalUnits - (floor * unitsPerFloor));
    
    for (let room = 1; room <= unitsOnThisFloor; room++) {
      const roomNumber = `${property.code}${floor}${room.toString().padStart(2, '0')}`;
      const isShop = floor === 0 && room <= 4; // First 4 on ground floor are shops
      
      // Randomly assign status with realistic distribution
      const rand = Math.random();
      let status: PaymentStatus;
      let amountPaid: number | undefined;
      
      if (rand < 0.15) {
        status = 'vacant';
      } else if (rand < 0.70) {
        status = 'paid';
        amountPaid = isShop ? 15000 : 8000;
      } else if (rand < 0.85) {
        status = 'overdue';
        amountPaid = 0;
      } else {
        status = 'partial';
        amountPaid = isShop ? 7500 : 4000;
      }
      
      units.push({
        id: `unit-${roomNumber}`,
        propertyId: property.id,
        roomNumber,
        floor: floorName,
        type: isShop ? 'shop' : 'residential',
        rentAmount: isShop ? 15000 : 8000,
        status,
        amountPaid,
        dueDate: '2025-10-05',
        lastPaymentDate: status !== 'vacant' && status !== 'overdue' ? '2025-10-02' : undefined,
      });
    }
  }
  
  return units.slice(0, property.totalUnits);
}

// Generate all units
export const allUnits: Unit[] = properties.flatMap(prop => generateUnits(prop));

// Mock tenants
export const tenants: Tenant[] = [
  {
    id: 'tenant-001',
    fullName: 'James Mwangi',
    idNumber: '28471930',
    phone: '+254712345678',
    email: 'james.mwangi@example.com',
    unitId: 'unit-A001',
    depositAmount: 8000,
    moveInDate: '2024-01-15',
    kycCompleted: true,
  },
  {
    id: 'tenant-002',
    fullName: 'Sarah Njeri',
    idNumber: '35892047',
    phone: '+254723456789',
    email: 'sarah.njeri@example.com',
    unitId: 'unit-A002',
    depositAmount: 8000,
    moveInDate: '2024-03-20',
    kycCompleted: true,
  },
  {
    id: 'tenant-003',
    fullName: 'Peter Omondi',
    idNumber: '41203948',
    phone: '+254734567890',
    email: 'peter.omondi@example.com',
    unitId: 'unit-A003',
    depositAmount: 15000,
    moveInDate: '2023-11-10',
    kycCompleted: true,
  },
  {
    id: 'tenant-004',
    fullName: 'Grace Wanjiku',
    idNumber: '29384756',
    phone: '+254745678901',
    email: 'grace.wanjiku@example.com',
    unitId: 'unit-B101',
    depositAmount: 8000,
    moveInDate: '2024-06-01',
    kycCompleted: false,
  },
  {
    id: 'tenant-005',
    fullName: 'David Kamau',
    idNumber: '38475629',
    phone: '+254756789012',
    email: 'david.kamau@example.com',
    unitId: 'unit-B102',
    depositAmount: 8000,
    moveInDate: '2024-08-15',
    kycCompleted: true,
  },
];

// Mock transactions
export const transactions: Transaction[] = [
  {
    id: 'txn-001',
    tenantId: 'tenant-001',
    unitId: 'unit-A001',
    amount: 8000,
    paymentMethod: 'Jenga PGW',
    transactionRef: 'JGW2025100201234',
    timestamp: '2025-10-02T08:30:00Z',
    status: 'verified',
    ipnReceived: true,
  },
  {
    id: 'txn-002',
    tenantId: 'tenant-002',
    unitId: 'unit-A002',
    amount: 8000,
    paymentMethod: 'Jenga PGW',
    transactionRef: 'JGW2025100202345',
    timestamp: '2025-10-02T09:15:00Z',
    status: 'verified',
    ipnReceived: true,
  },
  {
    id: 'txn-003',
    tenantId: 'tenant-003',
    unitId: 'unit-A003',
    amount: 15000,
    paymentMethod: 'Jenga PGW',
    transactionRef: 'JGW2025100203456',
    timestamp: '2025-10-02T10:45:00Z',
    status: 'verified',
    ipnReceived: true,
  },
  {
    id: 'txn-004',
    tenantId: 'tenant-005',
    unitId: 'unit-B102',
    amount: 4000,
    paymentMethod: 'Jenga PGW',
    transactionRef: 'JGW2025100204567',
    timestamp: '2025-10-01T14:20:00Z',
    status: 'verified',
    ipnReceived: true,
  },
  {
    id: 'txn-005',
    tenantId: 'tenant-004',
    unitId: 'unit-B101',
    amount: 2000,
    paymentMethod: 'Bank Transfer',
    transactionRef: 'BNK2025093012345',
    timestamp: '2025-09-30T11:00:00Z',
    status: 'pending',
    ipnReceived: false,
  },
];

// Mock audit logs
export const auditLogs: AuditLog[] = [
  {
    id: 'audit-001',
    timestamp: '2025-10-02T08:31:00Z',
    actor: 'System',
    action: 'Payment Verified',
    description: 'Jenga PGW IPN received and verified for unit A001',
    entityType: 'Transaction',
    entityId: 'txn-001',
  },
  {
    id: 'audit-002',
    timestamp: '2025-10-02T09:16:00Z',
    actor: 'System',
    action: 'Payment Verified',
    description: 'Jenga PGW IPN received and verified for unit A002',
    entityType: 'Transaction',
    entityId: 'txn-002',
  },
  {
    id: 'audit-003',
    timestamp: '2025-10-01T10:00:00Z',
    actor: 'Admin',
    action: 'Tenant Onboarded',
    description: 'New tenant David Kamau added to unit B102',
    entityType: 'Tenant',
    entityId: 'tenant-005',
  },
  {
    id: 'audit-004',
    timestamp: '2025-10-01T14:21:00Z',
    actor: 'System',
    action: 'Payment Verified',
    description: 'Partial payment received for unit B102',
    entityType: 'Transaction',
    entityId: 'txn-004',
  },
  {
    id: 'audit-005',
    timestamp: '2025-09-30T15:30:00Z',
    actor: 'Manager',
    action: 'Mode Changed',
    description: 'Connection mode switched from Demo to Live',
    entityType: 'System',
    entityId: 'sys-001',
  },
];

// Calculate dashboard stats
export function calculateStats(units: Unit[]) {
  const totalUnits = units.length;
  const vacantUnits = units.filter(u => u.status === 'vacant').length;
  const occupiedUnits = totalUnits - vacantUnits;
  const paidUnits = units.filter(u => u.status === 'paid').length;
  const overdueUnits = units.filter(u => u.status === 'overdue').length;
  const partialUnits = units.filter(u => u.status === 'partial').length;
  
  const totalRentCollected = units
    .filter(u => u.amountPaid)
    .reduce((sum, u) => sum + (u.amountPaid || 0), 0);
  
  const overdueAmount = units
    .filter(u => u.status === 'overdue')
    .reduce((sum, u) => sum + u.rentAmount, 0);
  
  const collectionRate = occupiedUnits > 0 
    ? ((paidUnits + partialUnits) / occupiedUnits) * 100 
    : 0;
  
  return {
    totalUnits,
    occupiedUnits,
    vacantUnits,
    totalRentCollected,
    overdueAmount,
    partialPayments: partialUnits,
    collectionRate: Math.round(collectionRate),
  };
}

// Sample IPN payload for testing
export const sampleIpnPayload = {
  transaction_id: 'JGW2025100212345',
  amount: 8000,
  currency: 'KES',
  account_number: 'A101',
  customer_name: 'John Doe',
  payment_date: new Date().toISOString(),
  status: 'SUCCESS',
  reference: 'RENT_OCT_2025',
};
