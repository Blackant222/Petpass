'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/store/auth';

const profileData = {
    owner: {
        name: 'علی رضایی',
        email: 'ali.rezaei@example.com',
        avatar: 'https://picsum.photos/seed/owner/100/100',
        fallback: 'عر'
    },
    vet: {
        name: 'دکتر محمدی',
        email: 'dr.mohammadi@petpass.vet',
        avatar: 'https://picsum.photos/seed/vet/100/100',
        fallback: 'دم'
    },
    admin: {
        name: 'ادمین سیستم',
        email: 'admin@petpass.pro',
        avatar: 'https://picsum.photos/seed/admin/100/100',
        fallback: 'اس'
    }
}

export function UserProfile() {
  const { role } = useAuthStore();
  const data = role ? profileData[role] : null;

  if (!data) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-9 w-9">
        <AvatarImage
          src={data.avatar}
          alt={data.name}
        />
        <AvatarFallback>{data.fallback}</AvatarFallback>
      </Avatar>
      <div className="grid gap-0.5 text-sm text-right">
        <div className="font-medium">{data.name}</div>
        <div className="text-xs text-sidebar-foreground/70" dir="ltr">
          {data.email}
        </div>
      </div>
    </div>
  );
}
