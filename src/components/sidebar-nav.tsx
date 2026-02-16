"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  BarChart3,
  Feather,
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/flocks", label: "Flocks", icon: Users },
  { href: "/logs", label: "Logs", icon: ClipboardList },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <Feather className="w-8 h-8 text-primary shrink-0" />
          <span className="text-lg font-semibold font-headline group-data-[collapsible=icon]:hidden">
            PoultryPal
          </span>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        <SidebarGroup>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
      </SidebarMenu>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} PoultryPal
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
