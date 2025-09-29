import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { MainNav } from '@/components/main-nav';
import { PawPrint } from 'lucide-react';
import { UserProfile } from '@/components/user-profile';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'پت‌پَس',
  description: 'همراه دیجیتال سلامت حیوان خانگی شما',
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <SidebarProvider>
          <div className="flex min-h-full">
            <Sidebar>
              <SidebarHeader>
                <Link href="/dashboard" className="flex items-center gap-2">
                  <PawPrint className="size-8 text-primary" />
                  <span className="text-xl font-semibold">پت‌پَس</span>
                </Link>
              </SidebarHeader>
              <SidebarContent>
                <MainNav />
              </SidebarContent>
              <SidebarFooter>
                <UserProfile />
              </SidebarFooter>
            </Sidebar>
            <div className="flex flex-col flex-1">
              <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 md:hidden">
                <SidebarTrigger />
                <Link href="/dashboard" className="flex items-center gap-2">
                  <PawPrint className="size-7 text-primary" />
                  <span className="text-lg font-semibold">پت‌پَس</span>
                </Link>
              </header>
              <SidebarInset>
                <main className="p-4 sm:p-6 lg:p-8">{children}</main>
              </SidebarInset>
            </div>
          </div>
          <Toaster />
        </SidebarProvider>
    )
}
