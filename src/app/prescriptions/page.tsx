import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { PlusCircle, Download } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { prescriptions } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"

export default function PrescriptionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Prescriptions"
        description="Manage and track all pet prescriptions."
      >
        <Button>
          <PlusCircle />
          New Prescription
        </Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Prescription History</CardTitle>
          <CardDescription>
            A log of all issued prescriptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pet Name</TableHead>
                <TableHead>Medication</TableHead>
                <TableHead>Date Issued</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prescriptions.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.petName}</TableCell>
                  <TableCell>{p.medication}</TableCell>
                  <TableCell>{p.dateIssued}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        p.status === 'Active' &&
                          'border-green-600 text-green-600 bg-green-50 dark:bg-green-950',
                        p.status === 'Completed' &&
                          'border-blue-600 text-blue-600 bg-blue-50 dark:bg-blue-950',
                        p.status === 'Expired' &&
                          'border-gray-600 text-gray-600 bg-gray-50 dark:bg-gray-950'
                      )}
                    >
                      {p.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
