import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import React from 'react'

import { SignedIn, UserButton } from "@clerk/nextjs"
import { AppSidebar } from "./components/AppSiderBar"


export const metadata = {
    title: "Dashboard | TechJob",
    description: "Dashboard para el usuario",
} 

export default function DashboardLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
     <SidebarProvider>
     <AppSidebar />
      <main className="w-full min-h-screen p-6">
        <div className="flex justify-between">
          <SidebarTrigger className="text-white"/>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
        {children}
      </main>
   
      </SidebarProvider>
    </div>
  )
}
