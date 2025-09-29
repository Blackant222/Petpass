import type { LucideIcon } from 'lucide-react';

export type UserRole = 'owner' | 'vet' | 'admin';

export type Pet = {
  id: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Other';
  breed: string;
  dob: string;
  sex: 'Male' | 'Female';
  microchipId: string;
  ownerName: string;
  imageUrl: string;
  imageHint: string;
  status: 'Healthy' | 'Needs Attention' | 'Sick';
};

export type TimelineEvent = {
  id: string;
  date: string;
  type: 'Vaccination' | 'Treatment' | 'Prescription' | 'Report' | 'Checkup';
  title: string;
  description: string;
  Icon: LucideIcon;
};

export type Prescription = {
  id: string;
  petName: string;
  medication: string;
  dateIssued: string;
  status: 'Active' | 'Completed' | 'Expired';
};

export type Activity = {
  id: string;
  description: string;
  petName: string;
  timestamp: string;
};

export type Reminder = {
  id: string;
  petName: string;
  task: 'Vaccination' | 'Medication' | 'Checkup' | 'Anti-Parasitic';
  dueDate: string;
};

export type LabReport = {
  id: string;
  petName: string;
  reportName: string;
  dateUploaded: string;
  summary: string;
};
