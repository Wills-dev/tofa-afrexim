import { usePaginatedList } from "@/lib/hooks/usePaginatedList";

export const useGetSupervisorUsers = () => {
  const list = usePaginatedList<any>(`/agent/supervisor/users`);
  return { ...list, allSupervisorAgents: list.items, getAllSupervisorAgents: list.fetchItems };
};
