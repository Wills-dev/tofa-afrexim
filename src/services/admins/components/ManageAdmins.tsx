"use client";
import Container from "@/components/atoms/Container/Container";
import DashboardHeader from "@/components/molecules/DashboardHeader/DashboardHeader";
import DateRangePicker from "@/components/molecules/DateRangePicker/DateRangePicker";
import TableSkeleton from "@/components/molecules/skeletonLoaders/TableSkeleton";
import DataTable from "@/components/organisms/DataTable/DataTable";
import { useProcessingStats } from "../hooks/useProcessingStats";
import { useAdminStatsTable } from "../hooks/useAdminStatsTable";
import { exportAdminStats } from "../helpers/filterAdmins";
import { adminColumns } from "./Column";

export default function ManageAdmins() {
  const stats = useProcessingStats();
  const table = useAdminStatsTable(stats.admins);
  return <Container>
    <div className="space-y-6">
      <DashboardHeader title="Manage Admin" description="Review admin processing statistics" isAdmin />
      <DateRangePicker onDateRangeChange={stats.handleDateRangeChange} className="w-fit" />
      {stats.loading && <TableSkeleton />}
      {stats.error && <p role="alert" className="text-red-600">{stats.error}</p>}
      {!stats.loading && !stats.error && <DataTable {...table} columns={adminColumns} exportMapper={exportAdminStats} exportFilename="admin-processing-stats" />}
    </div>
  </Container>;
}
