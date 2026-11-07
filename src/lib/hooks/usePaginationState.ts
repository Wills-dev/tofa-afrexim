import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const usePaginationState = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPage = Math.max(1, Math.floor(Number(searchParams.get("page")) || 1));
  const initialLimit = [10, 20, 30, 40, 50].includes(Number(searchParams.get("limit"))) ? Number(searchParams.get("limit")) : 10;
  const initialStatus = searchParams.get("status") || "";

  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, updateLimit] = useState(initialLimit);
  const setLimit = (value: number) => { updateLimit(value); setCurrentPage(1); };
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [totalItems, setTotalItems] = useState(0);
  const [status, updateStatus] = useState<string>(initialStatus);
  const setStatus = (value: string) => { updateStatus(value); setCurrentPage(1); };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    } else {
      return;
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    } else {
      return;
    }
  };

  const goToLastPage = () => {
    setCurrentPage(totalPages);
  };

  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  const isLastPage = () => {
    return currentPage === totalPages;
  };

  const isFirstPage = () => {
    return currentPage === 1;
  };

  const updateUrl = (newPage: number, newLimit: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    params.set("limit", String(newLimit));
    if (status) params.set("status", status);
    else if (!status) params.delete("status");
    router.replace(`?${params.toString()}`);
  };

  useEffect(() => {
    updateUrl(currentPage, limit);
  }, [currentPage, limit, status]);

  return {
    loading,
    setLoading,
    currentPage,
    totalPages,
    setTotalPages,
    limit,
    setLimit,
    nextPage,
    prevPage,
    goToFirstPage,
    goToLastPage,
    isFirstPage,
    isLastPage,
    searchTerm,
    setSearchTerm,
    handleSearch,
    setCurrentPage,
    totalItems,
    setTotalItems,
    status,
    setStatus,
  };
};
