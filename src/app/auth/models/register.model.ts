export interface Phone {
  countryCode: string;
  phoneNumber: number;
}

export interface RegisterRequest {
  username: string;
  email: string;
  phone: Phone;
  password: string;
}
