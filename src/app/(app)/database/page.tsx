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

export default function DatabasePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="پایگاه داده"
        description="مدیریت پایگاه داده‌های سراسری"
      >
        <Button>
          <PlusCircle />
          افزودن آیتم جدید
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
            در اینجا شما (ادمین) قادر خواهید بود تا لیست‌های سراسری واکسن‌ها و داروها را مدیریت کنید.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
