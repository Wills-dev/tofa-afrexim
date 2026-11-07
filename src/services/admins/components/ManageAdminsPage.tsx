"use client";
import { adminMenuItems } from "@/lib/constants";
import DashboardLayout from "@/components/templates/DashboardLayout/DashboardLayout";
import ProtectedRoute from "@/components/templates/ProtectedRoute/ProtectedRoute";
import ManageAdmins from "./ManageAdmins";
import { useManageAdminAccess } from "../hooks/useManageAdminAccess";

export default function ManageAdminsPage() {
  const allowed = useManageAdminAccess();
  return <ProtectedRoute requiredRoles={["admin", "superadmin"]}>
    {allowed && <DashboardLayout menuItems={adminMenuItems}><ManageAdmins /></DashboardLayout>}
  </ProtectedRoute>;
}
