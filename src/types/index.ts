export interface Organization {
  id: string;
  name: string;
  type: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  establishedDate: string;
  barcode: string;
  totalAdmins: number;
  totalUsers: number;
  totalBooks: number;
}

export interface Admin {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  barcode: string;
  joinedDate: string;
  managedUsers: number;
  role: 'admin';
}

export interface User {
  id: string;
  organizationId: string;
  adminId: string;
  name: string;
  email: string;
  phone: string;
  membershipType: string;
  barcode: string;
  joinedDate: string;
  currentBooks: number;
  totalFines: number;
  role: 'user';
}

export interface Book {
  id: string;
  barcode: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  section: string;
  rack: string;
  publisher: string;
  publishedYear: number;
  edition: string;
  totalQuantity: number;
  availableQuantity: number;
  language: string;
  pages: number;
  description: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  bookId: string;
  bookTitle: string;
  bookBarcode: string;
  type: 'issue' | 'return' | 'renew';
  status: 'active' | 'completed' | 'overdue';
  issueDate: string;
  dueDate: string;
  returnDate: string | null;
  fine: number;
  renewalCount: number;
  adminId: string;
  adminName: string;
  blockchainHash: string;
  blockNumber: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'organization' | 'admin' | 'user';
  organizationId?: string;
  barcode: string;
}
