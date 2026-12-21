
export interface BookingService {
  _id: string;
  name: string;
  category: string;
  image?: string;
  price: number;
}

export interface BookingProvider {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

export type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface Booking {
  _id: string;
  service: BookingService | null;
  provider: BookingProvider | null;
  bookingDate: string;
  timeSlot: string;
  address: string;
  price: number;
  status: BookingStatus;
  createdAt: string;
  duration?: string;
}

export interface CustomerDashboardData {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
}

export interface CustomerDashboardResponse {
  success: boolean;
  message: string;
  stats: CustomerDashboardData;
  recentBookings: Booking[];
}
export interface MyBookingsResponse {
  success: boolean;
  message: string;
  totalBookings: number;
  bookings: Booking[];
}