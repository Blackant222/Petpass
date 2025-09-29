import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { labReports } from '@/lib/data';
import { ReportUploader } from './_components/report-uploader';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Lab Reports"
        description="Upload and analyze lab results with AI-powered summaries."
      />
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <ReportUploader />
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Uploaded Reports</CardTitle>
              <CardDescription>
                View history and AI summaries of lab reports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {labReports.map((report) => (
                  <AccordionItem key={report.id} value={report.id}>
                    <AccordionTrigger>
                      <div className="flex flex-col text-left">
                        <span className="font-semibold">{report.reportName}</span>
                        <span className="text-sm text-muted-foreground">
                          {report.petName} - {report.dateUploaded}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm leading-relaxed">{report.summary}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
