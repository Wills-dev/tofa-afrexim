import { usePaginatedList } from "@/lib/hooks/usePaginatedList";
import { CompanyType } from "../types";

export const useGetAllCompanies = () => {
  const list = usePaginatedList<CompanyType>(`/company`, true);
  return { ...list, allCompanies: list.items, getCompaines: list.fetchItems };
};
