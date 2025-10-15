import BtnCreateInterview from "@/components/shared/BtnCreateInterview/BtnCreateInterview";
import Logo from "@/components/shared/Logo/Logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Calendar,
  FlaskConical,
  Home,
  Inbox,
  ScrollText,
  Search,
  Settings,
  WalletCards,
} from "lucide-react";
import AccessStatus from "./AccessStatus/AccessStatus";


// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "#",
    icon: Home,
  },
  {
    title: "Entrevistas",
    url: "#",
    icon: FlaskConical,
  },
  {
    title: "Todas las entrevistas",
    url: "#",
    icon: ScrollText,
  },
  {
    title: "Pagos",
    url: "#",
    icon: WalletCards,
  },
  {
    title: "Configuraciones",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="text-white">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
      <SidebarGroup>
        <BtnCreateInterview />
      </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild size="lg">
                    <a href={item.url}>
                      <item.icon className="h-10 w-10 shrink-0 !text-3xl" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter >
        <AccessStatus />
      </SidebarFooter >

    </Sidebar>
  );
}
