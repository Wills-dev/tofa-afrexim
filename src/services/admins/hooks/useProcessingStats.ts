import { useEffect, useState } from "react";
import { DateRange } from "@/lib/types";
import { formatDateForCallback } from "@/lib/helpers/dateFormats";
import { getProcessingStats } from "../api/getProcessingStats";
import { AdminProcessingStat } from "../types";

export function useProcessingStats() {
  const [range, setRange] = useState<DateRange>({ startDate: null, endDate: null });
  const [admins, setAdmins] = useState<AdminProcessingStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const handleDateRangeChange = (selected: DateRange) => {
    if ((!selected.startDate && !selected.endDate) || (selected.startDate && selected.endDate)) setRange(selected);
  };
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    getProcessingStats(
      range.startDate ? formatDateForCallback(range.startDate) : undefined,
      range.endDate ? formatDateForCallback(range.endDate) : undefined,
      controller.signal,
    )
      .then(response => { if (!controller.signal.aborted) setAdmins(response.data); })
      .catch(() => { if (!controller.signal.aborted) setError("Unable to load admin statistics."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [range]);
  return { admins, loading, error, handleDateRangeChange };
}
