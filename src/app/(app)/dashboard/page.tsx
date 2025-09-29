import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { PawPrint, Bell, Stethoscope, PlusCircle } from 'lucide-react';
import { recentActivities, upcomingReminders, petData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

const StatCard = ({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="داشبورد دامپزشک">
        <Button>
          <PlusCircle />
          نسخه جدید
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="تعداد کل حیوانات"
          value={petData.length.toString()}
          icon={PawPrint}
        />
        <StatCard title="ملاقات‌های پیش‌رو" value="۸" icon={Bell} />
        <StatCard title="نسخه‌های در انتظار" value="۳" icon={Stethoscope} />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>فعالیت‌های اخیر</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>حیوان</TableHead>
                  <TableHead>فعالیت</TableHead>
                  <TableHead>زمان</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell className="font-medium">
                      {activity.petName}
                    </TableCell>
                    <TableCell>{activity.description}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {activity.timestamp}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>یادآوری‌های پیش‌رو</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>حیوان</TableHead>
                  <TableHead>وظیفه</TableHead>
                  <TableHead>موعد</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingReminders.map((reminder) => (
                  <TableRow key={reminder.id}>
                    <TableCell className="font-medium">
                      {reminder.petName}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{reminder.task}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {reminder.dueDate}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
