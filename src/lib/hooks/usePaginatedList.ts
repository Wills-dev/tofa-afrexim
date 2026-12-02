import { useCallback, useEffect, useRef, useState } from "react";
import { axiosInstance } from "@/lib/axiosInstance";
import { usePaginationState } from "./usePaginationState";
import { DateRange } from "@/lib/types";
import { formatDateForCallback } from "@/lib/helpers/dateFormats";

export function usePaginatedList<T>(endpoint: string, searchOnSubmit = false) {
  const pagination = usePaginationState();
  const { currentPage, limit, searchTerm, status, setLoading, setTotalPages, setTotalItems } = pagination;
  const [items, setItems] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentRange, setCurrentRange] = useState<DateRange>({ startDate: null, endDate: null });
  const [submittedSearch, setSubmittedSearch] = useState("");
  const activeSearch = searchOnSubmit ? submittedSearch : searchTerm;
  const request = useRef(0);
  const fetchItems = useCallback(async () => {
    const id = ++request.current;
    setLoading(true);
    setError(null);
    try {
      const { data } = await axiosInstance.get(endpoint, { params: {
        page: currentPage, limit, search: activeSearch || undefined, status: status || undefined,
        startDate: currentRange.startDate ? formatDateForCallback(currentRange.startDate) : undefined,
        endDate: currentRange.endDate ? formatDateForCallback(currentRange.endDate) : undefined,
      } });
      if (id !== request.current) return;
      setItems(data.data || []);
      setTotalPages(data.pagination?.totalPages || 1);
      setTotalItems(data.pagination?.totalItems || 0);
    } catch {
      if (id === request.current) { setItems([]); setError("Unable to load records. Please try again."); }
    } finally {
      if (id === request.current) setLoading(false);
    }
  }, [endpoint, currentPage, limit, activeSearch, status, currentRange, setLoading, setTotalPages, setTotalItems]);
  useEffect(() => {
    const timer = setTimeout(fetchItems, 250);
    return () => { clearTimeout(timer); request.current++; };
  }, [fetchItems]);
  const handleSearch = (term: string) => {
    if (searchOnSubmit) pagination.setSearchTerm(term);
    else pagination.handleSearch(term);
  };
  const submitSearch = () => {
    const term = searchTerm.trim();
    if (!searchOnSubmit || (term === submittedSearch && currentPage === 1)) {
      void fetchItems();
      return;
    }
    pagination.setCurrentPage(1);
    setSubmittedSearch(term);
  };
  const handleDateRangeChange = (range: DateRange) => {
    pagination.setCurrentPage(1);
    setCurrentRange(range);
  };
  return { ...pagination, handleSearch, submitSearch, items, error, fetchItems, currentRange, handleDateRangeChange };
}
