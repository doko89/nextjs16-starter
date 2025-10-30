"use client"

import * as React from "react"
import {
  Home,
  User,
  Settings,
  FileText,
  CreditCard,
  HelpCircle,
  LogOut,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { useSession, signOut } from "next-auth/react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function UserSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session } = useSession()

  const userNavItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: Home,
      isActive: true,
    },
    {
      title: "Profile",
      url: "/dashboard/profile",
      icon: User,
    },
    {
      title: "Documents",
      url: "/dashboard/documents",
      icon: FileText,
      items: [
        {
          title: "My Files",
          url: "/dashboard/documents/files",
        },
        {
          title: "Shared",
          url: "/dashboard/documents/shared",
        },
        {
          title: "Trash",
          url: "/dashboard/documents/trash",
        },
      ],
    },
    {
      title: "Billing",
      url: "/dashboard/billing",
      icon: CreditCard,
      items: [
        {
          title: "Plans",
          url: "/dashboard/billing/plans",
        },
        {
          title: "Payment Methods",
          url: "/dashboard/billing/payment-methods",
        },
        {
          title: "Invoices",
          url: "/dashboard/billing/invoices",
        },
      ],
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
      icon: Settings,
      items: [
        {
          title: "Account",
          url: "/dashboard/settings/account",
        },
        {
          title: "Preferences",
          url: "/dashboard/settings/preferences",
        },
        {
          title: "Security",
          url: "/dashboard/settings/security",
        },
      ],
    },
    {
      title: "Help & Support",
      url: "/dashboard/help",
      icon: HelpCircle,
    },
  ]

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1">
          <Home className="h-6 w-6" />
          <span className="font-semibold">User Portal</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={userNavItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{
          name: session?.user?.name || "User",
          email: session?.user?.email || "user@example.com",
          avatar: session?.user?.image || "/avatars/user.jpg"
        }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}