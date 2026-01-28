import { MOCK_ORGANIZATIONS, MOCK_ADMINS, MOCK_USERS } from '@/constants/mockData';
import type { AuthUser } from '@/types';

const AUTH_STORAGE_KEY = 'librarychain_auth';

export function login(email: string, password: string): AuthUser | null {
  // Mock authentication - in V1, any password works for demonstration
  
  // Check organizations
  const org = MOCK_ORGANIZATIONS.find(o => o.contactEmail === email);
  if (org) {
    const authUser: AuthUser = {
      id: org.id,
      name: org.name,
      email: org.contactEmail,
      role: 'organization',
      barcode: org.barcode,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
    return authUser;
  }
  
  // Check admins
  const admin = MOCK_ADMINS.find(a => a.email === email);
  if (admin) {
    const authUser: AuthUser = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: 'admin',
      organizationId: admin.organizationId,
      barcode: admin.barcode,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
    return authUser;
  }
  
  // Check users
  const user = MOCK_USERS.find(u => u.email === email);
  if (user) {
    const authUser: AuthUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: 'user',
      organizationId: user.organizationId,
      barcode: user.barcode,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
    return authUser;
  }
  
  return null;
}

export function logout(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function getCurrentUser(): AuthUser | null {
  const stored = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored) as AuthUser;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}
