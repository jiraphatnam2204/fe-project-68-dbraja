export interface Company {
  _id: string;
  name: string;
  business?: string;
  address?: string;
  province?: string;
  postalcode?: string;
  tel?: string;
  picture?: string;
  image?: string;
  website?: string;
}

export interface UserProfile {
  _id?: string; // Added to support raw MongoDB objects
  id: string;
  name: string;
  email: string;
  tel: string;
  role: string;
}

export interface Registration {
  _id: string;
  apptDate: string;
  bookingDate?: string;
  // Now TypeScript knows the user can be a string ID OR a populated user object
  user: string | Partial<UserProfile>; 
  company: Company;
  companyName?: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  data?: UserProfile;
  token?: string;
}

export interface CompanyStat {
  numRegistrations: number;
  companyName: string;
}

export interface RegistrationStats {
  success: boolean;
  totalRegistrations: number;
  companyStats: CompanyStat[];
}