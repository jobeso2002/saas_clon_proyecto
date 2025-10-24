"use client";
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
import { useEffect, useState } from "react";
import axios from "axios";
import { StripeDialogPayment } from "@/components/shared";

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
  const [hasUsedFreeTrial, setHasUsedFreeTrial] = useState<boolean | null>(
    null
  );
  const [hasPaid, setHasPaid] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchUserStatus = async () => {
      try {
        const res = await axios.get("/api/user/status");
        setHasPaid(res.data.hasPaid);
        setHasUsedFreeTrial(res.data.hasUsedFreeTrial);
      } catch (error) {
        console.log("Error", error);
      }
    };
    fetchUserStatus();
  }, []);

  return (
    <Sidebar className="text-white">
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          {(hasPaid || !hasUsedFreeTrial) && <BtnCreateInterview />}
          {!hasPaid && hasUsedFreeTrial && <StripeDialogPayment />}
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
      <SidebarFooter>
        <AccessStatus />
      </SidebarFooter>
    </Sidebar>
  );
}
