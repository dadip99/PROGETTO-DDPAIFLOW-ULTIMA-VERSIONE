
export interface Lead {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}

export interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}
