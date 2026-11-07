import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { canManageAdmins } from "@/lib/helpers/auth";
import ManageAdminsPage from "@/services/admins/components/ManageAdminsPage";

export default function Page() {
  const token = cookies().get("sessionToken")?.value;
  if (!token) redirect("/auth/login");
  let allowed = false;
  try {
    const user = jwtDecode<{ id: string; role: string; exp: number }>(token);
    allowed = canManageAdmins(user) && user.exp * 1000 > Date.now();
  } catch { /* Invalid sessions cannot access admin statistics. */ }
  if (!allowed) redirect("/unauthorized");
  return <ManageAdminsPage />;
}
