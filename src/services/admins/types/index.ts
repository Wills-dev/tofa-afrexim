export interface AdminProcessingStat {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "admin" | "superadmin";
  country: string;
  isActive: boolean;
  totalProcessed: number;
  totalApproved: number;
  totalDeclined: number;
}

export interface ProcessingStatsResponse {
  success: boolean;
  message: string;
  data: AdminProcessingStat[];
}
