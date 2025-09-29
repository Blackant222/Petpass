import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="مدیریت کاربران"
        description="مدیریت کاربران سیستم (صاحبان حیوانات و دامپزشکان)"
      >
        <Button>
          <PlusCircle />
          افزودن کاربر
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>در حال ساخت</CardTitle>
          <CardDescription>
            این بخش به زودی در دسترس خواهد بود.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            در اینجا شما (ادمین) قادر خواهید بود تا کاربران را مشاهده، ویرایش، و مدیریت کنید. همچنین می‌توانید حساب‌های دامپزشکان را تایید یا مسدود نمایید.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
