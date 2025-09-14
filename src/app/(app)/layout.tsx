import Link from "next/link";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import SidebarNav from "@/components/layout/sidebar-nav";
import SurakshaSaathiLogo from "@/components/logo";
import { LogOut, Settings } from "lucide-react";

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-sidebar text-sidebar-foreground md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b border-sidebar-border px-4 lg:h-[60px] lg:px-6">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline">
              <SurakshaSaathiLogo className="h-6 w-6" />
              <span className="">Suraksha Saathi</span>
            </Link>
          </div>
          <SidebarNav />
          <div className="mt-auto p-4 border-t border-sidebar-border">
             <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="@student" />
                    <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="font-semibold text-sm">Student User</span>
                    <span className="text-xs text-sidebar-foreground/80">student@example.com</span>
                </div>
                <div className="ml-auto flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent hover:text-primary-foreground" asChild>
                        <Link href="#">
                            <Settings className="h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent hover:text-primary-foreground" asChild>
                        <Link href="/">
                            <LogOut className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
             </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
