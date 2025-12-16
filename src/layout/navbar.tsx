import { 
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { links } from "./layout-data";

import {
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import najot from "@/assets/najot.svg";
import { Link } from "react-router-dom";
import { ActiveLink } from "@/components/active-link";

export function AppSidebar({ role }: { role: "admin" | "teacher" }) {
  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-center">
        <Link to={`/app/${role}`} className="flex items-center">
          <img
            className="w-auto h-12 max-w-full object-contain"
            src={najot}
            alt="Najot Ta'lim"
          />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroupContent className="p-0">
          <SidebarMenu>
            {links[role].map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <ActiveLink href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </ActiveLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}

