import { usePaginatedList } from "@/lib/hooks/usePaginatedList";

export const useGetAllSupervisors = () => {
  const list = usePaginatedList<any>(`/agent/supervisors/details`);
  return { ...list, allSupervisors: list.items, getSupervisors: list.fetchItems };
};
