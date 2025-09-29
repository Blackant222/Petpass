import { PawPrint } from 'lucide-react';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="absolute top-8 flex items-center gap-2">
            <PawPrint className="size-8 text-primary" />
            <span className="text-2xl font-semibold">پت‌پass</span>
        </div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
