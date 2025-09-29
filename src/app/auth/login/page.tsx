'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { UserRole } from '@/lib/types';

function LoginForm({ role }: { role: UserRole }) {
  const router = useRouter();
  const { login } = useAuthStore();

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(role);
    router.push('/dashboard');
  };

  return (
    <form onSubmit={handleLogin}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor={`${role}-email`}>ایمیل</Label>
          <Input
            id={`${role}-email`}
            type="email"
            placeholder="email@example.com"
            required
            dir="ltr"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${role}-password`}>رمز عبور</Label>
          <Input id={`${role}-password`} type="password" required dir="ltr" />
        </div>
        <Button type="submit" className="w-full">
          ورود
        </Button>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 text-sm">
        <div className="flex w-full justify-center">
          <Button variant="link" size="sm" asChild>
            <Link href="/auth/forgot-password">رمز عبور خود را فراموش کرده‌اید؟</Link>
          </Button>
        </div>
        <p>
          حساب کاربری ندارید؟{' '}
          <Button variant="link" size="sm" className="p-1" asChild>
            <Link href="/auth/register">ثبت نام کنید</Link>
          </Button>
        </p>
      </CardFooter>
    </form>
  );
}

export default function LoginPage() {
  return (
    <Tabs defaultValue="owner" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="owner">صاحب حیوان</TabsTrigger>
        <TabsTrigger value="vet">دامپزشک</TabsTrigger>
      </TabsList>
      <Card>
        <TabsContent value="owner">
          <CardHeader>
            <CardTitle>ورود صاحب حیوان</CardTitle>
            <CardDescription>
              برای دسترسی به حساب کاربری خود وارد شوید.
            </CardDescription>
          </CardHeader>
          <LoginForm role="owner" />
        </TabsContent>
        <TabsContent value="vet">
          <CardHeader>
            <CardTitle>ورود دامپزشک</CardTitle>
            <CardDescription>
              برای مدیریت پروفایل‌ها و نسخه‌ها وارد شوید.
            </CardDescription>
          </CardHeader>
          <LoginForm role="vet" />
        </TabsContent>
      </Card>
    </Tabs>
  );
}
