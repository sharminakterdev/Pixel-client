

"use client";

import { usePathname, useRouter } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
  sidebarConfig,
  type DashboardRole,
} from "./sidebar-config";

interface AppSidebarProps {
  role: DashboardRole;
}

export default function AppSidebar({ role }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const config = sidebarConfig[role];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b px-4 py-4">
        <button
          type="button"
          onClick={() => router.push(`/dashboard/${role}`)}
          className="flex items-center gap-2 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
            P
          </div>

          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-lg font-bold">PixelMart</h2>
            <p className="text-xs text-muted-foreground">
              {config.title}
            </p>
          </div>
        </button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            Dashboard Menu
          </SidebarGroupLabel>

          <SidebarMenu>
            {config.items.map((item) => {
              const isActive =
                pathname === item.url ||
                (item.url !== `/dashboard/${role}` &&
                  pathname.startsWith(`${item.url}/`));

              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={item.title}
                    onClick={() => router.push(item.url)}
                  >
                    <Icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <p className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          © 2026 PixelMart
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
