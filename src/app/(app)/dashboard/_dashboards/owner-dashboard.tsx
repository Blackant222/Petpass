import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { recentActivities, upcomingReminders, petData } from '@/lib/data';
import { MessageSquare, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function OwnerDashboard() {
  const myPet = petData[0]; // Assuming the owner has one pet for now

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={`داشبورد شما`}
        description={`خوش آمدید، در اینجا یک نمای کلی از وضعیت حیوان خانگی‌تان، ${myPet.name}، را می‌بینید.`}
      >
        <Button asChild>
          <Link href="/chatbot">
            <MessageSquare />
            چت با PetPal
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <Image
                  src={myPet.imageUrl}
                  alt={myPet.name}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint={myPet.imageHint}
                />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-xl font-bold">{myPet.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{myPet.breed}</p>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>یادآوری‌های پیش‌رو</CardTitle>
                    <CardDescription>کارهای مهمی که برای {myPet.name} باید انجام دهید.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>وظیفه</TableHead>
                        <TableHead>موعد</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {upcomingReminders.map((reminder) => (
                        <TableRow key={reminder.id}>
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

      <Card>
        <CardHeader>
          <CardTitle>فعالیت‌های اخیر</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>فعالیت</TableHead>
                <TableHead>زمان</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map((activity) => (
                <TableRow key={activity.id}>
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
    </div>
  );
}
