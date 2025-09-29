'use client';

import { useAuthStore } from '@/store/auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PawPrint, Stethoscope, ShieldCheck, HeartPulse, FileText, Bot } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const ownerFeatures = [
  {
    icon: PawPrint,
    title: 'مدیریت پروفایل حیوانات خانگی',
    description: 'تمام اطلاعات حیوانات خانگی خود را در یک مکان امن نگهداری کنید.'
  },
  {
    icon: FileText,
    title: 'خلاصه هوش مصنوعی',
    description: 'از گزارش‌های آزمایشگاهی و سوابق پزشکی حیوان خانگی خود خلاصه‌های قابل فهم دریافت کنید.'
  },
  {
    icon: Bot,
    title: 'چت‌بات هوشمند',
    description: 'سوالات خود را در مورد سلامت حیوان خانگی‌تان از دستیار هوشمند ما بپرسید.'
  }
];

const vetFeatures = [
  {
    icon: Stethoscope,
    title: 'مدیریت آسان بیماران',
    description: 'به راحتی سوابق پزشکی حیوانات تحت نظر خود را مدیریت و به‌روزرسانی کنید.'
  },
  {
    icon: ShieldCheck,
    title: 'صدور نسخه دیجیتال',
    description: 'نسخه‌های الکترونیکی را به سرعت و با استفاده از گفتار یا قالب‌های آماده ایجاد کنید.'
  },
  {
    icon: FileText,
    title: 'اسکن هوشمند مدارک',
    description: 'اطلاعات واکسن‌ها و آزمایش‌ها را با اسکن یک عکس به صورت خودکار استخراج کنید.'
  }
];

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="flex flex-col items-center p-6 text-center">
    <div className="p-4 mb-4 bg-primary/10 rounded-full">
      <Icon className="size-12 text-primary" />
    </div>
    <h3 className="mb-2 text-xl font-bold">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);


export default function OnboardingPage() {
  const router = useRouter();
  const { tempRole, login } = useAuthStore();
  const [features, setFeatures] = useState<typeof ownerFeatures>([]);

  useEffect(() => {
    if (!tempRole) {
      router.replace('/');
    } else {
      setFeatures(tempRole === 'owner' ? ownerFeatures : vetFeatures);
    }
  }, [tempRole, router]);

  const handleComplete = () => {
    if (tempRole) {
      login(tempRole);
      // Redirect to landing, middleware will handle redirect to dashboard
      router.replace('/'); 
    }
  };

  if (!tempRole) {
    return null; // Or a loading spinner
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">به پت‌پَس خوش آمدید!</CardTitle>
        <CardDescription>
          در اینجا برخی از کارهایی که می‌توانید به عنوان یک {tempRole === 'owner' ? 'صاحب حیوان' : 'دامپزشک'} انجام دهید، آمده است.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Carousel className="w-full">
          <CarouselContent>
            {features.map((feature, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                    <FeatureCard {...feature} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="rtl:-right-12 ltr:-left-12" />
          <CarouselNext className="ltr:-right-12 rtl:-left-12" />
        </Carousel>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={handleComplete}>
          شروع استفاده از برنامه
        </Button>
      </CardFooter>
    </Card>
  );
}
