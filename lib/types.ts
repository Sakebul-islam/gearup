// Mirrors backend/prisma/schema/*.prisma exactly (Assignment-4/backend).

export type Role = "ADMIN" | "PROVIDER" | "CUSTOMER";
export type UserStatus = "ACTIVE" | "SUSPENDED";
export type RentalStatus =
  | "PLACED"
  | "CONFIRMED"
  | "PAID"
  | "PICKED_UP"
  | "RETURNED"
  | "CANCELLED";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";
export type PaymentMethod = "CARD";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  role: Role;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: { gearItems: number };
};

export type GearItemProvider = Pick<User, "id" | "name" | "email">;

export type BookedRange = { startDate: string; endDate: string; quantity: number };

export type GearItem = {
  id: string;
  name: string;
  description: string;
  brand: string;
  pricePerDay: number;
  stock: number;
  isAvailable: boolean;
  imageUrl: string | null;
  images: string[];
  categoryId: string;
  providerId: string;
  createdAt: string;
  updatedAt: string;
  category?: Category;
  provider?: GearItemProvider;
  reviews?: Review[];
  _count?: { reviews?: number; orderItems?: number };
  averageRating?: number;
};

export type RentalOrderItem = {
  id: string;
  rentalOrderId: string;
  gearItemId: string;
  quantity: number;
  pricePerDay: number;
  subtotal: number;
  gearItem?: GearItem;
};

export type OrderPartyInfo = Pick<User, "id" | "name" | "email" | "phone">;

export type RentalOrder = {
  id: string;
  customerId: string;
  providerId: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  status: RentalStatus;
  createdAt: string;
  updatedAt: string;
  customer?: OrderPartyInfo;
  provider?: OrderPartyInfo;
  items?: RentalOrderItem[];
  payment?: Payment | null;
};

export type Payment = {
  id: string;
  transactionId: string;
  rentalOrderId: string;
  amount: number;
  method: PaymentMethod;
  provider: string;
  status: PaymentStatus;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
  rentalOrder?: Pick<
    RentalOrder,
    "id" | "status" | "customerId" | "providerId" | "totalAmount" | "startDate" | "endDate"
  >;
};

export type Review = {
  id: string;
  userId: string;
  gearItemId: string;
  rentalOrderId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
  user?: Pick<User, "id" | "name">;
  gearItem?: Pick<GearItem, "id" | "name">;
};

// Backend response envelope (src/utils/sendResponse.ts + globalErrorHandler.ts)
export type ApiMeta = {
  page: number;
  limit: number;
  total: number;
  totalPage?: number;
};

export type ApiIssue = { path: string; message: string };

export type ApiSuccess<T> = {
  success: true;
  statusCode?: number;
  message: string;
  data: T;
  meta?: ApiMeta;
};

export type ApiError = {
  success: false;
  message: string;
  errorDetails?: {
    name?: string;
    issues?: ApiIssue[];
    [key: string]: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// Shared shape every useActionState-driven form action resolves to.
export type ActionState = ApiResponse<unknown> | null;

// Client-safe (no "server-only" dependency) — import this instead of
// lib/session.ts from any Client Component (e.g. Navbar).
export const DASHBOARD_PATH_BY_ROLE: Record<Role, string> = {
  CUSTOMER: "/dashboard/customer",
  PROVIDER: "/dashboard/provider",
  ADMIN: "/dashboard/admin",
};
