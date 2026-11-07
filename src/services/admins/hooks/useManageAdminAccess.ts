import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/contexts/AuthState";
import { canManageAdmins } from "@/lib/helpers/auth";

export function useManageAdminAccess() {
  const { currentUser, userLoading } = useContext(AuthContext);
  const router = useRouter();
  const allowed = canManageAdmins(currentUser);
  useEffect(() => {
    if (!userLoading && currentUser && !allowed) router.replace("/unauthorized");
  }, [userLoading, currentUser, allowed, router]);
  return allowed;
}
