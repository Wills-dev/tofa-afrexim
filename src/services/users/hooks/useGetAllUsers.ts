import { usePaginatedList } from "@/lib/hooks/usePaginatedList";

export const useGetAllUsers = () => {
  const list = usePaginatedList<any>(`/agent/all`);
  return { ...list, allAgents: list.items, getAgents: list.fetchItems };
};
