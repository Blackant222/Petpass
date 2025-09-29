'use client';
import { useAuthStore } from '@/store/auth';
import { useSidebar } from '@/components/ui/sidebar';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  PawPrint,
  Stethoscope,
  Microscope,
  MessageSquare,
  Settings,
  Users,
  Database,
  Briefcase,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const ownerLinks = [
  { href: '/dashboard', label: 'داشبورد', icon: Home },
  { href: '/pets', label: 'حیوانات من', icon: PawPrint },
  { href: '/prescriptions', label: 'نسخه‌ها', icon: Stethoscope },
  { href: '/reports', label: 'گزارش‌ها', icon: Microscope },
  { href: '/chatbot', label: 'چت‌بات هوش مصنوعی', icon: MessageSquare },
];

const vetLinks = [
  { href: '/dashboard', label: 'داشبورد', icon: Home },
  { href: '/pets', label: 'حیوانات', icon: PawPrint },
  { href: '/prescriptions', label: 'نسخه‌ها', icon: Stethoscope },
  { href: '/clinics', label: 'کلینیک‌ها', icon: Briefcase },
];

const adminLinks = [
    { href: '/dashboard', label: 'داشبورد', icon: Home },
    { href: '/users', label: 'کاربران', icon: Users },
    { href: '/database', label: 'پایگاه داده', icon: Database },
];

const roleLinks = {
    owner: ownerLinks,
    vet: vetLinks,
    admin: adminLinks
};


export function MainNav() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { role, logout } = useAuthStore();
  const router = useRouter();

  const isLinkActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };
  
  const handleLogout = () => {
    logout();
    router.push('/');
  }

  const links = role ? roleLinks[role] : [];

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
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={handleLogout}
            tooltip={{ children: 'خروج', hidden: state === 'expanded', side: 'left' }}
          >
            <LogOut />
            <span>خروج</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </div>
  );
}
