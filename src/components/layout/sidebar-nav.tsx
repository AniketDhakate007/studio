"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  ShieldAlert,
  Orbit,
  Phone,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/modules", icon: BookOpen, label: "Modules" },
  { href: "/drills", icon: Orbit, label: "Virtual Drills" },
  { href: "/alerts", icon: ShieldAlert, label: "Alerts" },
  { href: "/emergency-contacts", icon: Phone, label: "Emergency Contacts" },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex-1">
      <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
        <TooltipProvider>
          {navItems.map(({ href, icon: Icon, label }) => (
            <Tooltip key={href}>
              <TooltipTrigger asChild>
                <Link
                  href={href}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:text-primary-foreground hover:bg-sidebar-accent",
                    (pathname === href || (href !== "/dashboard" && pathname.startsWith(href)))
                      ? "bg-sidebar-accent text-primary-foreground"
                      : "text-sidebar-foreground",
                    "justify-start my-1"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
    </div>
  );
}
