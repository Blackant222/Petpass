import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { petData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PetsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Pet Profiles">
        <Button>
          <PlusCircle />
          Add Pet
        </Button>
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {petData.map((pet) => (
          <Link key={pet.id} href={`/pets/${pet.id}`} className="group">
            <Card className="overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={pet.imageUrl}
                    alt={pet.name}
                    fill
                    className="object-cover"
                    data-ai-hint={pet.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-bold group-hover:text-primary">
                    {pet.name}
                  </CardTitle>
                  <Badge
                    variant={
                      pet.status === 'Healthy'
                        ? 'default'
                        : pet.status === 'Needs Attention'
                        ? 'secondary'
                        : 'destructive'
                    }
                    className={cn(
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
              </CardContent>
              <CardFooter className="p-4 pt-0 text-xs text-muted-foreground">
                Owned by {pet.ownerName}
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
