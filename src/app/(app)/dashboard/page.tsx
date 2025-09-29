'use client';
import { useAuthStore } from '@/store/auth';
import OwnerDashboard from './_dashboards/owner-dashboard';
import VetDashboard from './_dashboards/vet-dashboard';
import AdminDashboard from './_dashboards/admin-dashboard';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { role, isLoggedIn } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace('/auth/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null; // or a loading spinner
  }

  switch (role) {
    case 'owner':
      return <OwnerDashboard />;
    case 'vet':
      return <VetDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
        // This case should ideally not be reached if logic is correct
        return (
            <div>
                <p>نقش کاربری مشخص نشده است. لطفاً دوباره وارد شوید.</p>
            </div>
        )
  }
}
