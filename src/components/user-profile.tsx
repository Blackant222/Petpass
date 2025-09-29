import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function UserProfile() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-9 w-9">
        <AvatarImage
          src="https://picsum.photos/seed/vet/100/100"
          alt="Dr. Smith"
        />
        <AvatarFallback>DS</AvatarFallback>
      </Avatar>
      <div className="grid gap-0.5 text-sm">
        <div className="font-medium">Dr. Smith</div>
        <div className="text-xs text-sidebar-foreground/70">
          dr.smith@petpass.vet
        </div>
      </div>
    </div>
  );
}
