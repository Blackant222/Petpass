'use client';
import { usePathname } from 'next/navigation';
import {
  Home,
  PawPrint,
  Stethoscope,
  Microscope,
  MessageSquare,
  Settings,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { useSidebar } from '@/components/ui/sidebar';

const links = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/pets', label: 'Pets', icon: PawPrint },
  { href: '/prescriptions', label: 'Prescriptions', icon: Stethoscope },
  { href: '/reports', label: 'Lab Reports', icon: Microscope },
  { href: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
];

export function MainNav() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isLinkActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-full flex-col justify-between">
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={isLinkActive(link.href)}
              tooltip={{
                children: link.label,
                hidden: state === 'expanded',
              }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === '/settings'}
            tooltip={{ children: 'Settings', hidden: state === 'expanded' }}
          >
            <Link href="/settings">
              <Settings />
              <span>Settings</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
