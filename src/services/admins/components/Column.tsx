import { createColumnHelper } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdminProcessingStat } from "../types";

const columnHelper = createColumnHelper<AdminProcessingStat>();
const fields = [
  ["firstName", "First Name"],
  ["lastName", "Last Name"],
  ["role", "Role"],
  ["isActive", "Status"],
  ["totalProcessed", "Total Processed"],
  ["totalApproved", "Total Approved"],
  ["totalDeclined", "Total Declined"],
] as const;

export const adminColumns = fields.map(([key, label]) => columnHelper.accessor(key, {
  header: ({ column }) => <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
    {label}<ArrowUpDown className="ml-2 h-4 w-4" />
  </Button>,
  cell: ({ getValue }) => key === "isActive"
    ? <span className={getValue() ? "text-green-600" : "text-red-500"}>{getValue() ? "Active" : "Inactive"}</span>
    : String(getValue()),
}));
