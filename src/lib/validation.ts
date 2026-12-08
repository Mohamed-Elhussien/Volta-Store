import type { CustomerInfo } from "@/types";

export type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues extends LoginValues {
  name: string;
  confirmPassword: string;
}

export function validateLogin(v: LoginValues): Errors<LoginValues> {
  const errors: Errors<LoginValues> = {};
  if (!EMAIL.test(v.email)) errors.email = "Enter a valid email address.";
  if (!v.password) errors.password = "Enter your password.";
  return errors;
}

export function validateRegister(v: RegisterValues): Errors<RegisterValues> {
  const errors: Errors<RegisterValues> = {};
  if (v.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!EMAIL.test(v.email)) errors.email = "Enter a valid email address.";
  if (v.password.length < 8 || !/[A-Za-z]/.test(v.password) || !/\d/.test(v.password)) {
    errors.password = "Use at least 8 characters with a letter and a number.";
  }
  if (v.confirmPassword !== v.password) errors.confirmPassword = "Passwords do not match.";
  return errors;
}

export function validateCheckout(v: CustomerInfo): Errors<CustomerInfo> {
  const errors: Errors<CustomerInfo> = {};
  if (v.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!EMAIL.test(v.email)) errors.email = "Enter a valid email address.";
  if (!PHONE.test(v.phone)) errors.phone = "Enter a phone number with 7 to 15 digits.";
  if (v.address.trim().length < 8) errors.address = "Enter your full delivery address.";
  return errors;
}
