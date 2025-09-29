'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/store/auth';
import type { UserRole } from '@/lib/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function RegistrationForm({ role }: { role: UserRole }) {
  const router = useRouter();
  const { setTempRole } = useAuthStore();

  const handleRegister = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTempRole(role);
    router.push('/auth/onboarding');
  };

  return (
    <form onSubmit={handleRegister}>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor={`${role}-name`}>نام کامل</Label>
          <Input id={`${role}-name`} placeholder="نام خود را وارد کنید" required />
        </div>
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
          <Label htmlFor={`${role}-phone`}>شماره تلفن</Label>
          <Input
            id={`${role}-phone`}
            type="tel"
            placeholder="09123456789"
            required
            dir="ltr"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${role}-password`}>رمز عبور</Label>
          <Input id={`${role}-password`} type="password" required dir="ltr" />
        </div>
        {role === 'vet' && (
          <div className="space-y-2">
            <Label htmlFor="vet-license">شماره نظام دامپزشکی</Label>
            <Input
              id="vet-license"
              placeholder="شماره نظام دامپزشکی خود را وارد کنید"
              required
              dir="ltr"
            />
          </div>
        )}
        <Button type="submit" className="w-full">
          ثبت نام
        </Button>
      </CardContent>
      <CardFooter className="justify-center text-sm">
        <p>
          قبلا ثبت‌نام کرده‌اید؟{' '}
          <Button variant="link" size="sm" className="p-1" asChild>
            <Link href="/auth/login">وارد شوید</Link>
          </Button>
        </p>
      </CardFooter>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <Tabs defaultValue="owner" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="owner">صاحب حیوان</TabsTrigger>
        <TabsTrigger value="vet">دامپزشک</TabsTrigger>
      </TabsList>
      <Card>
        <TabsContent value="owner">
          <CardHeader>
            <CardTitle>ثبت نام صاحب حیوان</CardTitle>
            <CardDescription>
              برای مدیریت سلامت حیوان خانگی خود یک حساب کاربری ایجاد کنید.
            </CardDescription>
          </CardHeader>
          <RegistrationForm role="owner" />
        </TabsContent>
        <TabsContent value="vet">
          <CardHeader>
            <CardTitle>ثبت نام دامپزشک</CardTitle>
            <CardDescription>
              به عنوان یک دامپزشک تایید شده به پت‌پَس بپیوندید.
            </CardDescription>
          </CardHeader>
          <RegistrationForm role="vet" />
        </TabsContent>
      </Card>
    </Tabs>
  );
}
