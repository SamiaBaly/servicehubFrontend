
export interface ServiceProvider {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface Service {
  _id: string;
  provider: ServiceProvider | null;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: string;
  image?: string;
  averageRating: number;
  totalReviews: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServicesResponse {
  success: boolean;
  message: string;
  totalServices: number;
  services: Service[];
}

export interface ServiceDetailsResponse {
  success: boolean;
  message: string;
  service: Service;
}
