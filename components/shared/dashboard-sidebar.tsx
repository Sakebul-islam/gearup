"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  DashboardSquare01Icon,
  ShoppingCart01Icon,
  CreditCardIcon,
  Package01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/types";

type SidebarItem = { label: string; href: string; icon: IconSvgElement };

const ITEMS_BY_ROLE: Record<Role, SidebarItem[]> = {
  CUSTOMER: [
    { label: "Overview", href: "/dashboard/customer", icon: DashboardSquare01Icon },
    { label: "My Orders", href: "/dashboard/customer/orders", icon: ShoppingCart01Icon },
    { label: "Payments", href: "/dashboard/customer/payments", icon: CreditCardIcon },
  ],
  PROVIDER: [
    { label: "Overview", href: "/dashboard/provider", icon: DashboardSquare01Icon },
    { label: "My Gear", href: "/dashboard/provider/gear", icon: Package01Icon },
    { label: "Orders", href: "/dashboard/provider/orders", icon: ShoppingCart01Icon },
  ],
  ADMIN: [
    { label: "Overview", href: "/dashboard/admin", icon: DashboardSquare01Icon },
    { label: "Users", href: "/dashboard/admin/users", icon: UserGroupIcon },
    { label: "Gear", href: "/dashboard/admin/gear", icon: Package01Icon },
    { label: "Rentals", href: "/dashboard/admin/rentals", icon: ShoppingCart01Icon },
  ],
};

const NavLinks = ({ items, pathname }: { items: SidebarItem[]; pathname: string }) => {
  return items.map((item) => {
    const isActive = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
          isActive
            ? "bg-primary text-primary-foreground"
            : "text-foreground/70 hover:bg-muted hover:text-foreground",
        )}
      >
        <HugeiconsIcon icon={item.icon} size={16} />
        {item.label}
      </Link>
    );
  });
};

export const DashboardSidebar = ({ role }: { role: Role }) => {
  const pathname = usePathname();
  const items = ITEMS_BY_ROLE[role];

  return (
    <>
      <div className="border-b border-border px-4 py-2 md:hidden">
        <div className="flex gap-2 overflow-x-auto">
          <NavLinks items={items} pathname={pathname} />
        </div>
      </div>
      <aside className="hidden w-56 shrink-0 border-r border-border p-4 md:block">
        <nav className="flex flex-col gap-1">
          <NavLinks items={items} pathname={pathname} />
        </nav>
      </aside>
    </>
  );
};
