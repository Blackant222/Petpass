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
  { href: '/dashboard', label: 'داشبورد', icon: Home },
  { href: '/pets', label: 'حیوانات', icon: PawPrint },
  { href: '/prescriptions', label: 'نسخه‌ها', icon: Stethoscope },
  { href: '/reports', label: 'گزارش‌ها', icon: Microscope },
  { href: '/chatbot', label: 'چت‌بات هوش مصنوعی', icon: MessageSquare },
];

export function MainNav() {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isLinkActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href;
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
                side: 'left'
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
            tooltip={{ children: 'تنظیمات', hidden: state === 'expanded', side: 'left' }}
          >
            <Link href="/settings">
              <Settings />
              <span>تنظیمات</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
