"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "./sidebar-nav";
import { UserNav } from "./user-nav";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { useOnboarding } from "@/hooks/use-onboarding";
import { OnboardingDialog } from "@/components/onboarding";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isOnboardingOpen, setOnboardingOpen, openOnboarding } = useOnboarding();

  return (
    <>
      <OnboardingDialog open={isOnboardingOpen} onOpenChange={setOnboardingOpen} />
      <SidebarProvider>
        <SidebarNav />
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="w-full flex-1">
              {/* Can add search or other header elements here */}
            </div>
            <Button variant="ghost" size="icon" onClick={openOnboarding} aria-label="Show onboarding guide">
              <Info className="h-5 w-5" />
            </Button>
            <UserNav />
          </header>
          <main className="flex-1 p-4 md:p-8">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
