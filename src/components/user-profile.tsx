import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-9 w-9">
        <AvatarImage
          src="https://picsum.photos/seed/vet/100/100"
          alt="دکتر رضایی"
        />
        <AvatarFallback>در</AvatarFallback>
      </Avatar>
      <div className="grid gap-0.5 text-sm text-right">
        <div className="font-medium">دکتر رضایی</div>
        <div className="text-xs text-sidebar-foreground/70" dir="ltr">
          dr.rezaei@petpass.vet
        </div>
      </div>
    </div>
  );
}
