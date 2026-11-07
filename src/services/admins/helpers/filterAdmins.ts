import { AdminProcessingStat } from "../types";

export function filterAdmins(admins: AdminProcessingStat[], search: string): AdminProcessingStat[] {
  if (!Array.isArray(admins)) throw new Error("Expected the admin records from response.data to be an array.");
  const term = search.trim().toLowerCase();
  return admins.filter((admin): admin is AdminProcessingStat => {
    if (!admin || typeof admin !== "object" || Array.isArray(admin)) return false;
    return [admin.firstName, admin.lastName, admin.role]
      .some(value => String(value ?? "").toLowerCase().includes(term));
  });
}

export function exportAdminStats(admin: AdminProcessingStat) {
  return {
    "First Name": admin.firstName,
    "Last Name": admin.lastName,
    Role: admin.role,
    Status: admin.isActive ? "Active" : "Inactive",
    "Total Processed": admin.totalProcessed,
    "Total Approved": admin.totalApproved,
    "Total Declined": admin.totalDeclined,
  };
}
