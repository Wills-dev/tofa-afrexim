import { useContext } from "react";
import { usePathname } from "next/navigation";
import { AuthContext } from "@/contexts/AuthState";
import { hasRoleAccess } from "@/lib/helpers/auth";
import { MenuItems } from "@/lib/types";

export function useSidebarNavigation(items: MenuItems[]) {
  const { currentUser } = useContext(AuthContext);
  const pathname = usePathname();
  const visibleItems = items.filter(item => currentUser &&
    hasRoleAccess(item.link, currentUser.role, currentUser.id));
  return { visibleItems, pathname };
}
