import { Activity, CalendarDays, FileAudio, FileText, Home, Lock, Settings, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "./ui/sidebar";

export default function Layout() {
  const navigation = [
    { label: "Dashboard", href: "/", icon: Home },
    { label: "Patients", href: "/patients", icon: Users },
    { label: "Appointments", href: "/appointments", icon: CalendarDays },
    { label: "Call Recording", href: "/call-recording", icon: FileAudio },
    { label: "AI Summaries", href: "/ai-summaries", icon: FileText },
    { label: "Access Control", href: "/access-control", icon: Lock },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full min-w-0 bg-background text-foreground">
        <Sidebar variant="inset" className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="border-b border-sidebar-border px-3 py-4">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Activity className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-sidebar-foreground">MediCall AI</p>
                <p className="text-xs text-muted-foreground">Care Ops Workspace</p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.href}
                          end={item.href === "/"}
                          className={({ isActive }) =>
                            isActive
                              ? "bg-sidebar-primary text-sidebar-primary-foreground"
                              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          }
                        >
                          <item.icon className="size-4" />
                          <span>{item.label}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <SidebarInset className="w-full min-w-0 bg-muted/30">
          <AppHeader showSearch showNotifications />
          <main className="w-full min-w-0 flex-1 p-4 md:p-6">
            <Outlet />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
