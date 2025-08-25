
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import React from 'react'
import { AppSidebar } from "../components"

export const metadata = {
    title: "Dashboard | TechJob",
    description: "Dashboard para el usuario",
} 

export default function DashboardLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
     <SidebarProvider>
     <AppSidebar />
      <main>
        <div>
          <SidebarTrigger />
        </div>
        {children}
      </main>
   
      </SidebarProvider>
    </div>
  )
}
