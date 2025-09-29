import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Database, ShieldCheck, Users } from 'lucide-react';
import Link from 'next/link';

const StatCard = ({
  title,
  value,
  icon: Icon,
  link,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  link: string;
}) => (
  <Link href={link}>
    <Card className="hover:bg-muted/50 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  </Link>
);

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="داشبورد ادمین"
        description="مدیریت کلی سیستم پت‌پس"
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="کاربران کل" value="1,250" icon={Users} link="/users" />
        <StatCard
          title="دامپزشکان تایید شده"
          value="150"
          icon={ShieldCheck}
          link="/users?role=vet"
        />
        <StatCard
          title="داروهای ثبت شده"
          value="5,420"
          icon={Database}
          link="/database"
        />
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>لاگ‌های سیستم</CardTitle>
            <CardDescription>
              فعالیت‌های اخیر در سطح سیستم را مشاهده کنید.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              بخش لاگ‌های سیستم در حال ساخت است.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
