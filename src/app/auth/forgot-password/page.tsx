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
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
    const router = useRouter();

    const handleReset = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock logic
        console.log("Password reset link sent.");
        router.push('/auth/login');
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>فراموشی رمز عبور</CardTitle>
        <CardDescription>
          ایمیل خود را وارد کنید تا لینک بازیابی رمز عبور برایتان ارسال شود.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleReset}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">ایمیل</Label>
            <Input id="email" type="email" placeholder="email@example.com" required dir="ltr"/>
          </div>
          <Button type="submit" className="w-full">ارسال لینک بازیابی</Button>
        </CardContent>
        <CardFooter className="justify-center">
            <Button variant="link" asChild>
                <Link href="/auth/login">بازگشت به صفحه ورود</Link>
            </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
