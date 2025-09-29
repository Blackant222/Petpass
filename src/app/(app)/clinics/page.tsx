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

export default function ClinicsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="کلینیک‌ها"
        description="کلینیک‌های خود را مدیریت کنید."
      >
        <Button>
          <PlusCircle />
          افزودن کلینیک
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
            در اینجا شما قادر خواهید بود کلینیک‌های دامپزشکی خود را اضافه و مدیریت کنید، اطلاعات تماس را به‌روز کنید و دامپزشکان مرتبط را مشخص نمایید.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
