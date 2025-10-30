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
      url: "/profile",
      icon: User,
    },
    {
      title: "Documents",
      url: "/documents",
      icon: FileText,
      items: [
        {
          title: "My Files",
          url: "/documents/files",
        },
        {
          title: "Shared",
          url: "/documents/shared",
        },
        {
          title: "Trash",
          url: "/documents/trash",
        },
      ],
    },
    {
      title: "Billing",
      url: "/billing",
      icon: CreditCard,
      items: [
        {
          title: "Plans",
          url: "/billing/plans",
        },
        {
          title: "Payment Methods",
          url: "/billing/payment-methods",
        },
        {
          title: "Invoices",
          url: "/billing/invoices",
        },
      ],
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
      items: [
        {
          title: "Account",
          url: "/settings/account",
        },
        {
          title: "Preferences",
          url: "/settings/preferences",
        },
        {
          title: "Security",
          url: "/settings/security",
        },
      ],
    },
    {
      title: "Help & Support",
      url: "/help",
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