import { usePaginatedList } from "@/lib/hooks/usePaginatedList";
import { CompanyType } from "../types";

export const useGetAllSupervisorCompanies = () => {
  const list = usePaginatedList<CompanyType>(`/agent/supervisor/companies`, true);
  return { ...list, allSupervisorCompanies: list.items, getAllSupervisorCompanies: list.fetchItems };
};
