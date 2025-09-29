import type { Metadata } from 'next';
import './globals.css';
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
  title: 'PetPass',
  description: 'Your Digital Pet Health Companion',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased h-full', 'dark')}>
        <SidebarProvider>
          <div className="flex min-h-full">
            <Sidebar>
              <SidebarHeader>
                <Link href="/" className="flex items-center gap-2">
                  <PawPrint className="size-8 text-primary" />
                  <span className="text-xl font-semibold">PetPass</span>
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
                <Link href="/" className="flex items-center gap-2">
                  <PawPrint className="size-7 text-primary" />
                  <span className="text-lg font-semibold">PetPass</span>
                </Link>
              </header>
              <SidebarInset>
                <main className="p-4 sm:p-6 lg:p-8">{children}</main>
              </SidebarInset>
            </div>
          </div>
          <Toaster />
        </SidebarProvider>
      </body>
    </html>
  );
}
