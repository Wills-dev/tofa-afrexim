import { axiosInstance } from "@/lib/axiosInstance";
import { ProcessingStatsResponse } from "../types";

export async function getProcessingStats(startDate: string | undefined, endDate: string | undefined, signal: AbortSignal) {
  const { data } = await axiosInstance.get<ProcessingStatsResponse>("/company/admins/processing-stats", {
    params: { startDate, endDate }, signal,
  });
  if (!data.success || !Array.isArray(data.data)) throw new Error(data.message || "Invalid statistics response");
  return data;
}
