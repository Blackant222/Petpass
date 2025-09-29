import Image from 'next/image';
import { notFound } from 'next/navigation';
import { petData, timelineEvents } from '@/lib/data';
import { TimelineEvent } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  FileUp,
  Pencil,
  QrCode,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { ScanVaccineDialog } from './_components/scan-vaccine-dialog';

const HealthTimeline = ({ events }: { events: TimelineEvent[] }) => (
  <div className="relative pl-8 after:absolute after:inset-y-0 after:w-px after:bg-border after:left-4">
    {events.map((event, index) => (
      <div
        key={event.id}
        className={cn(
          'grid items-start grid-cols-[auto_1fr] gap-x-3 mb-8 relative'
        )}
      >
        <div className="flex items-center justify-center -translate-x-1/2 left-4 absolute top-1">
          <span
            className={cn(
              'flex items-center justify-center w-8 h-8 rounded-full bg-card text-card-foreground border-2',
              event.type === 'Checkup' && 'border-blue-500 text-blue-500',
              event.type === 'Vaccination' && 'border-green-500 text-green-500',
              event.type === 'Treatment' && 'border-yellow-500 text-yellow-500',
              event.type === 'Report' && 'border-purple-500 text-purple-500',
              event.type === 'Prescription' &&
                'border-red-500 text-red-500'
            )}
          >
            <event.Icon className="w-4 h-4" />
          </span>
        </div>
        <div className="pt-1">
          <p className="text-sm text-muted-foreground">{event.date}</p>
          <h4 className="font-semibold text-card-foreground">{event.title}</h4>
          <p className="text-sm text-muted-foreground">{event.description}</p>
        </div>
      </div>
    ))}
  </div>
);

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const pet = petData.find((p) => p.id === params.id);
  const events = timelineEvents[params.id] || [];

  if (!pet) {
    notFound();
  }

  const petDetails = [
    { label: 'Species', value: pet.species },
    { label: 'Breed', value: pet.breed },
    { label: 'Date of Birth', value: pet.dob },
    { label: 'Sex', value: pet.sex },
    { label: 'Microchip ID', value: pet.microchipId },
    { label: 'Owner', value: pet.ownerName },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={pet.name} description={`Health profile for ${pet.name}`}>
        <Button variant="outline">
          <Share2 /> Share
        </Button>
        <Button>
          <Pencil /> Edit Profile
        </Button>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 flex flex-col gap-8">
          <Card>
            <CardContent className="p-0">
              <div className="relative h-64 w-full">
                <Image
                  src={pet.imageUrl}
                  alt={pet.name}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint={pet.imageHint}
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">{pet.name}</h2>
                  <Badge
                    variant={
                      pet.status === 'Healthy'
                        ? 'default'
                        : pet.status === 'Needs Attention'
                        ? 'secondary'
                        : 'destructive'
                    }
                    className={cn('text-xs',
                      pet.status === 'Healthy' &&
                        'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
                      pet.status === 'Needs Attention' &&
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
                      pet.status === 'Sick' &&
                        'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                    )}
                  >
                    {pet.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{pet.breed}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {petDetails.map((detail, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-muted-foreground">{detail.label}</span>
                  <span className="font-medium text-right">{detail.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground">
             <CardContent className="p-6 flex items-center gap-4">
                <QrCode className="size-16 shrink-0"/>
                <div>
                    <h3 className="font-bold text-lg">Digital Pet ID</h3>
                    <p className="text-sm text-primary-foreground/80">Scan to view {pet.name}&apos;s public profile.</p>
                </div>
             </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row justify-between items-center">
              <div>
                <CardTitle>Health Timeline</CardTitle>
                <CardDescription>
                  A chronological record of health events.
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <ScanVaccineDialog />
                <Button variant="outline">
                  <FileUp /> Add Record
                </Button>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              {events.length > 0 ? (
                <HealthTimeline events={events} />
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <ShieldCheck className="mx-auto h-12 w-12" />
                  <h3 className="mt-4 text-lg font-semibold">
                    No Health Events
                  </h3>
                  <p className="mt-2 text-sm">
                    Add vaccinations, treatments, and reports to build {pet.name}
                    &apos;s timeline.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
