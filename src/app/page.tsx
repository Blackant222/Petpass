import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { PawPrint, ShieldCheck, HeartPulse, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="flex flex-col items-center p-6 text-center bg-card rounded-lg shadow-md border">
    <div className="p-3 mb-4 bg-primary/10 rounded-full">
      <Icon className="size-8 text-primary" />
    </div>
    <h3 className="mb-2 text-xl font-bold">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <PawPrint className="size-8 text-primary" />
            <h1 className="text-2xl font-bold">پت‌پَس</h1>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/auth/login">ورود</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">ثبت نام</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 text-center">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{backgroundImage: "url('https://picsum.photos/seed/hero/1600/900')"}}
                data-ai-hint="happy pet dog"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
                مدیریت سلامت حیوان خانگی شما، به سادگی
                </h2>
                <p className="max-w-2xl mx-auto mt-6 text-xl text-gray-200">
                پت‌پَس یک پلتفرم جامع برای مدیریت شناسنامه، سوابق واکسیناسیون، نسخه‌ها و گزارش‌های آزمایشگاهی حیوان خانگی شماست.
                </p>
                <div className="mt-10">
                <Button size="lg" asChild>
                    <Link href="/auth/register">همین حالا شروع کنید</Link>
                </Button>
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                ویژگی‌های اصلی پت‌پَس
              </h2>
              <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
                تمام چیزی که برای مراقبت از سلامت دوست پشمالوی خود نیاز دارید.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              <FeatureCard 
                icon={ShieldCheck}
                title="پاسپورت دیجیتال حیوان خانگی"
                description="تمام اطلاعات مهم حیوان خانگی شما از جمله واکسن‌ها، داروها و مشخصات، در یک مکان امن."
              />
              <FeatureCard 
                icon={HeartPulse}
                title="پیگیری سلامت و درمان"
                description="تاریخچه کامل درمان‌ها، داروها و گزارش‌های آزمایشگاهی را با خلاصه‌های هوشمند مشاهده کنید."
              />
              <FeatureCard 
                icon={Stethoscope}
                title="مدیریت آسان برای دامپزشکان"
                description="ثبت سریع واکسن، صدور نسخه دیجیتال و دسترسی به سوابق پزشکی حیوانات تحت نظر شما."
              />
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-muted/40 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight">
              آماده‌اید تا بهترین مراقبت را برای حیوان خانگی خود فراهم کنید؟
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              به هزاران صاحب حیوان خانگی و دامپزشک بپیوندید.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/auth/register">ایجاد حساب کاربری رایگان</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-background border-t">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} پت‌پَس. تمام حقوق محفوظ است.</p>
        </div>
      </footer>
    </div>
  );
}
