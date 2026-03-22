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

export interface Registration {
  _id: string;
  apptDate: string;
  bookingDate?: string;
  user: string;
  company: Company;
  companyName?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  tel: string;
  role: string;
}

export interface AuthResponse {
  success: boolean;
  data?: UserProfile;
  token?: string;
}
