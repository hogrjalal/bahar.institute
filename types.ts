
export interface Department {
  id: string;
  name: string;
}

export interface Teacher {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  departmentId: string;
  hourlyRate: number;
  profilePicture?: string;
}

export enum EnrollmentType {
  VIP = 'VIP',
  Hourly = 'کاتژمێر',
  FullSeason = 'وەرزی تەواو',
  FullCurriculum = 'مەنهەجی تەواو',
  SummerCourse = 'خولی هاوینە',
}

export interface Enrollment {
  id: string;
  departmentId: string;
  enrollmentType: EnrollmentType;
  price: number;
  hours?: number;
  date: string; // YYYY-MM-DD
}

export interface Student {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  grade: string;
  school: string;
  enrollments: Enrollment[];
  profilePicture?: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string; // YYYY-MM-DD
  spentBy: string;
  category: string;
}

export type UserRole = 'manager' | 'admin';

export interface UserPermissions {
  dashboard: boolean;
  departments: boolean;
  teachers: boolean;
  students: boolean;
  expenses: boolean;
  accounting: boolean;
  settings: boolean;
}

export interface User {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  fullName: string;
  permissions: UserPermissions;
}
