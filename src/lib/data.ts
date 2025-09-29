import {
  HeartPulse,
  Syringe,
  Pill,
  FileText,
  Stethoscope,
} from 'lucide-react';
import {
  Pet,
  TimelineEvent,
  Prescription,
  Activity,
  Reminder,
  LabReport,
} from '@/lib/types';
import { format, subDays, subMonths } from 'date-fns';
import { fa } from 'date-fns/locale';

const formatDate = (date: Date) => format(date, 'd MMMM yyyy', { locale: fa });

export const petData: Pet[] = [
  {
    id: '1',
    name: 'بادی',
    species: 'Dog',
    breed: 'گلدن رتریور',
    dob: '۱۳۹۸/۱۰/۲۵',
    sex: 'Male',
    microchipId: '981020033445566',
    ownerName: 'علی رضایی',
    imageUrl: 'https://picsum.photos/seed/buddy/400/400',
    imageHint: 'golden retriever',
    status: 'Healthy',
  },
  {
    id: '2',
    name: 'لوسی',
    species: 'Cat',
    breed: 'سیامی',
    dob: '۱۳۹۷/۰۳/۳۰',
    sex: 'Female',
    microchipId: '981020033445577',
    ownerName: 'سارا محمدی',
    imageUrl: 'https://picsum.photos/seed/lucy/400/400',
    imageHint: 'fluffy cat',
    status: 'Needs Attention',
  },
  {
    id: '3',
    name: 'مکس',
    species: 'Dog',
    breed: 'ژرمن شپرد',
    dob: '۱۴۰۰/۱۲/۱۹',
    sex: 'Male',
    microchipId: '981020033445588',
    ownerName: 'پریسا احمدی',
    imageUrl: 'https://picsum.photos/seed/max/400/400',
    imageHint: 'small dog',
    status: 'Healthy',
  },
  {
    id: '4',
    name: 'چارلی',
    species: 'Bird',
    breed: 'طوطی',
    dob: '۱۳۹۸/۰۸/۱۰',
    sex: 'Male',
    microchipId: 'N/A',
    ownerName: 'رضا قاسمی',
    imageUrl: 'https://picsum.photos/seed/charlie/400/400',
    imageHint: 'green parrot',
    status: 'Healthy',
  },
  {
    id: '5',
    name: 'بلا',
    species: 'Rabbit',
    breed: 'لوپ هلندی',
    dob: '۱۴۰۱/۱۰/۱۵',
    sex: 'Female',
    microchipId: '981020033445599',
    ownerName: 'مریم حسینی',
    imageUrl: 'https://picsum.photos/seed/bella/400/400',
    imageHint: 'white rabbit',
    status: 'Sick',
  },
];

export const timelineEvents: { [key: string]: TimelineEvent[] } = {
  '1': [
    {
      id: 't1-1',
      date: formatDate(subDays(new Date(), 5)),
      type: 'Checkup',
      title: 'چکاپ سالانه',
      description: 'معاینه روتین. تمام علائم حیاتی نرمال است.',
      Icon: HeartPulse,
    },
    {
      id: 't1-2',
      date: formatDate(subMonths(new Date(), 2)),
      type: 'Vaccination',
      title: 'واکسن هاری',
      description: 'دوز یادآور تزریق شد.',
      Icon: Syringe,
    },
    {
      id: 't1-3',
      date: formatDate(subMonths(new Date(), 6)),
      type: 'Treatment',
      title: 'پیشگیری از کک و کنه',
      description: 'دوز ماهانه استفاده شد.',
      Icon: Pill,
    },
  ],
  '2': [
    {
      id: 't2-1',
      date: formatDate(subDays(new Date(), 10)),
      type: 'Report',
      title: 'نتایج آزمایش خون',
      description: 'نتایج نشان‌دهنده افزایش جزئی آنزیم‌های کبدی است.',
      Icon: FileText,
    },
    {
      id: 't2-2',
      date: formatDate(subDays(new Date(), 10)),
      type: 'Prescription',
      title: 'مکمل تقویتی کبد',
      description: 'برای ۳۰ روز تجویز شد.',
      Icon: Stethoscope,
    },
  ],
};

export const prescriptions: Prescription[] = [
  {
    id: 'p1',
    petName: 'لوسی',
    medication: 'Denamarin',
    dateIssued: formatDate(subDays(new Date(), 10)),
    status: 'Active',
  },
  {
    id: 'p2',
    petName: 'بادی',
    medication: 'Simparica Trio',
    dateIssued: formatDate(subMonths(new Date(), 1)),
    status: 'Completed',
  },
  {
    id: 'p3',
    petName: 'بلا',
    medication: 'Baytril',
    dateIssued: formatDate(subDays(new Date(), 2)),
    status: 'Active',
  },
  {
    id: 'p4',
    petName: 'مکس',
    medication: 'Apoquel',
    dateIssued: formatDate(subMonths(new Date(), 3)),
    status: 'Expired',
  },
];

export const recentActivities: Activity[] = [
    {
        id: 'a1',
        petName: 'بلا',
        description: 'نسخه جدید ایجاد شد',
        timestamp: '۲ ساعت پیش',
    },
    {
        id: 'a2',
        petName: 'لوسی',
        description: 'گزارش آزمایشگاه بارگذاری شد',
        timestamp: '۱ روز پیش',
    },
    {
        id: 'a3',
        petName: 'بادی',
        description: 'چکاپ سالانه انجام شد',
        timestamp: '۵ روز پیش',
    },
    {
        id: 'a4',
        petName: 'مکس',
        description: 'پروفایل جدید حیوان ایجاد شد',
        timestamp: '۱ هفته پیش',
    },
];

export const upcomingReminders: Reminder[] = [
  {
    id: 'r1',
    petName: 'بادی',
    task: 'Medication',
    dueDate: '۲ روز دیگر',
  },
  {
    id: 'r2',
    petName: 'لوسی',
    task: 'Checkup',
    dueDate: '۱ هفته دیگر',
  },
  {
    id: 'r3',
    petName: 'مکس',
    task: 'Vaccination',
    dueDate: '۲ هفته دیگر',
  },
];

export const labReports: LabReport[] = [
  {
    id: 'lr1',
    petName: 'لوسی',
    reportName: 'آزمایش خون پنل سالمندی',
    dateUploaded: formatDate(subDays(new Date(), 10)),
    summary:
      'نتایج نشان‌دهنده افزایش جزئی آنزیم‌های کبدی (ALT) است. سایر مقادیر در محدوده طبیعی قرار دارند. توصیه می‌شود سه ماه دیگر یک چکاپ مجدد انجام شود.',
  },
  {
    id: 'lr2',
    petName: 'بادی',
    reportName: 'آزمایش خون قبل از جراحی',
    dateUploaded: formatDate(subMonths(new Date(), 7)),
    summary:
      'تمام پارامترهای خونی در محدوده طبیعی هستند. حیوان برای انجام عمل جراحی برنامه‌ریزی شده آماده است.',
  },
];

