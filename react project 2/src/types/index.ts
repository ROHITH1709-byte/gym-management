export type Role = "admin" | "trainer" | "member";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  planId?: string;
  status?: "active" | "expired" | "pending";
  expiryDate?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
}

export interface GymClass {
  id: string;
  name: string;
  trainer: string;
  time: string;
  day: string;
  capacity: number;
  booked: number;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  date: string;
  status: "success" | "failed";
  planName: string;
}
