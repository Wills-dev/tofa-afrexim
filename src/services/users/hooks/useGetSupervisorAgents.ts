import { usePaginatedList } from "@/lib/hooks/usePaginatedList";

export const useGetSupervisorAgents = (agentId: string) => {
  const list = usePaginatedList<any>(`/agent/supervisor/${agentId}`);
  return { ...list, agents: list.items, getSupervisorAgents: list.fetchItems };
};
