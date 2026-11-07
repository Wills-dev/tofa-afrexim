import { FormEvent, useMemo, useState } from "react";
import { AdminProcessingStat } from "../types";
import { filterAdmins } from "../helpers/filterAdmins";

export function useAdminStatsTable(admins: AdminProcessingStat[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [limit, updateLimit] = useState(10);
  const [page, setPage] = useState(1);
  const rows = useMemo(() => filterAdmins(admins, searchTerm), [admins, searchTerm]);
  const totalPages = Math.max(1, Math.ceil((rows?.length || 0) / limit));
  const currentPage = Math.min(page, totalPages);
  return {
    search: searchTerm,
    handleChange: (value: string) => { setSearchTerm(value); setPage(1); },
    handleSubmitSearch: (event: FormEvent) => event.preventDefault(), data: (rows || []).slice((currentPage - 1) * limit, currentPage * limit),
    limit, setLimit: (value: number) => { updateLimit(value); setPage(1); }, currentPage, totalPages,
    nextPage: () => setPage(Math.min(currentPage + 1, totalPages)), prevPage: () => setPage(Math.max(currentPage - 1, 1)),
    goToFirstPage: () => setPage(1), goToLastPage: () => setPage(totalPages),
    isFirstPage: () => currentPage === 1, isLastPage: () => currentPage === totalPages,
  };
}
