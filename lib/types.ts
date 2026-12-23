export type Role = "user" | "operator" | "admin";
export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";
export type OrderStatus = "pending" | "confirmed" | "dispatched" | "delivered" | "failed" | "cancelled";

export interface Me {
  id: string;
  email: string;
  name: string;
  image: string;
  role: Role;
  phone: string;
  district: string;
  address: string;
  farmName: string;
  isVerified: boolean;
}

export interface Crop {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
}

export interface Batch {
  _id: string;
  cropId: string;
  cropName: string;
  category: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
}

export interface BatchList {
  batches: Batch[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Order {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  operatorEmail: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: "unpaid" | "paid" | "refund_pending";
  tranId: string;
  createdAt: string;
}

export interface Payment {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  valId: string;
  amount: number;
  currency: string;
  status: "VALID" | "FAILED" | "CANCELLED";
  cardType: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  batchTitle?: string;
  createdAt: string;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: Role;
  phone?: string;
  district?: string;
  farmName?: string;
  isVerified?: boolean;
  createdAt?: string;
}
