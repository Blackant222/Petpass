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

export const petData: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    species: 'Dog',
    breed: 'Golden Retriever',
    dob: '2020-01-15',
    sex: 'Male',
    microchipId: '981020033445566',
    ownerName: 'John Doe',
    imageUrl: 'https://picsum.photos/seed/buddy/400/400',
    imageHint: 'golden retriever',
    status: 'Healthy',
  },
  {
    id: '2',
    name: 'Lucy',
    species: 'Cat',
    breed: 'Siamese',
    dob: '2018-06-20',
    sex: 'Female',
    microchipId: '981020033445577',
    ownerName: 'Jane Smith',
    imageUrl: 'https://picsum.photos/seed/lucy/400/400',
    imageHint: 'fluffy cat',
    status: 'Needs Attention',
  },
  {
    id: '3',
    name: 'Max',
    species: 'Dog',
    breed: 'German Shepherd',
    dob: '2022-03-10',
    sex: 'Male',
    microchipId: '981020033445588',
    ownerName: 'Peter Jones',
    imageUrl: 'https://picsum.photos/seed/max/400/400',
    imageHint: 'small dog',
    status: 'Healthy',
  },
  {
    id: '4',
    name: 'Charlie',
    species: 'Bird',
    breed: 'Parrot',
    dob: '2019-11-01',
    sex: 'Male',
    microchipId: 'N/A',
    ownerName: 'Susan Williams',
    imageUrl: 'https://picsum.photos/seed/charlie/400/400',
    imageHint: 'green parrot',
    status: 'Healthy',
  },
  {
    id: '5',
    name: 'Bella',
    species: 'Rabbit',
    breed: 'Holland Lop',
    dob: '2023-01-05',
    sex: 'Female',
    microchipId: '981020033445599',
    ownerName: 'Mike Brown',
    imageUrl: 'https://picsum.photos/seed/bella/400/400',
    imageHint: 'white rabbit',
    status: 'Sick',
  },
];

export const timelineEvents: { [key: string]: TimelineEvent[] } = {
  '1': [
    {
      id: 't1-1',
      date: format(subDays(new Date(), 5), 'MMM d, yyyy'),
      type: 'Checkup',
      title: 'Annual Checkup',
      description: 'Routine examination. All vitals are normal.',
      Icon: HeartPulse,
    },
    {
      id: 't1-2',
      date: format(subMonths(new Date(), 2), 'MMM d, yyyy'),
      type: 'Vaccination',
      title: 'Rabies Vaccination',
      description: 'Booster shot administered.',
      Icon: Syringe,
    },
    {
      id: 't1-3',
      date: format(subMonths(new Date(), 6), 'MMM d, yyyy'),
      type: 'Treatment',
      title: 'Flea & Tick Prevention',
      description: 'Monthly dose applied.',
      Icon: Pill,
    },
  ],
  '2': [
    {
      id: 't2-1',
      date: format(subDays(new Date(), 10), 'MMM d, yyyy'),
      type: 'Report',
      title: 'Blood Test Results',
      description: 'Results show slightly elevated liver enzymes.',
      Icon: FileText,
    },
    {
      id: 't2-2',
      date: format(subDays(new Date(), 10), 'MMM d, yyyy'),
      type: 'Prescription',
      title: 'Liver Support Supplement',
      description: 'Prescribed for 30 days.',
      Icon: Stethoscope,
    },
  ],
};

export const prescriptions: Prescription[] = [
  {
    id: 'p1',
    petName: 'Lucy',
    medication: 'Denamarin',
    dateIssued: format(subDays(new Date(), 10), 'MMM d, yyyy'),
    status: 'Active',
  },
  {
    id: 'p2',
    petName: 'Buddy',
    medication: 'Simparica Trio',
    dateIssued: format(subMonths(new Date(), 1), 'MMM d, yyyy'),
    status: 'Completed',
  },
  {
    id: 'p3',
    petName: 'Bella',
    medication: 'Baytril',
    dateIssued: format(subDays(new Date(), 2), 'MMM d, yyyy'),
    status: 'Active',
  },
  {
    id: 'p4',
    petName: 'Max',
    medication: 'Apoquel',
    dateIssued: format(subMonths(new Date(), 3), 'MMM d, yyyy'),
    status: 'Expired',
  },
];

export const recentActivities: Activity[] = [
  {
    id: 'a1',
    petName: 'Bella',
    description: 'New prescription created',
    timestamp: '2 hours ago',
  },
  {
    id: 'a2',
    petName: 'Lucy',
    description: 'Lab report uploaded',
    timestamp: '1 day ago',
  },
  {
    id: 'a3',
    petName: 'Buddy',
    description: 'Annual checkup completed',
    timestamp: '5 days ago',
  },
  {
    id: 'a4',
    petName: 'Max',
    description: 'New pet profile created',
    timestamp: '1 week ago',
  },
];

export const upcomingReminders: Reminder[] = [
  {
    id: 'r1',
    petName: 'Buddy',
    task: 'Medication',
    dueDate: 'In 2 days',
  },
  {
    id: 'r2',
    petName: 'Lucy',
    task: 'Checkup',
    dueDate: 'In 1 week',
  },
  {
    id: 'r3',
    petName: 'Max',
    task: 'Vaccination',
    dueDate: 'In 2 weeks',
  },
];

export const labReports: LabReport[] = [
  {
    id: 'lr1',
    petName: 'Lucy',
    reportName: 'Senior Panel Bloodwork',
    dateUploaded: format(subDays(new Date(), 10), 'MMM d, yyyy'),
    summary:
      'The results indicate slightly elevated liver enzymes (ALT). Other values are within normal ranges. A follow-up check is recommended in 3 months.',
  },
  {
    id: 'lr2',
    petName: 'Buddy',
    reportName: 'Pre-surgery Blood Test',
    dateUploaded: format(subMonths(new Date(), 7), 'MMM d, yyyy'),
    summary:
      'All blood parameters are within the normal range. The pet is cleared for the scheduled procedure.',
  },
];
