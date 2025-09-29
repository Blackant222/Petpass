'use client';
import { useEffect, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { getLabReportSummary } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, FileUp, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  success: false,
  error: undefined,
  summary: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <FileUp />}
      {pending ? 'Summarizing...' : 'Get Summary'}
    </Button>
  );
}

export function ReportUploader() {
  const [state, formAction] = useFormState(getLabReportSummary, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Summary Generated!',
        description: 'The lab report has been successfully summarized.',
      });
      formRef.current?.reset();
    }
  }, [state.success, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload New Report</CardTitle>
        <CardDescription>
          Select a PDF or image file to get an AI summary.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="file-upload">Lab Report File</Label>
            <Input id="file-upload" name="file" type="file" />
          </div>

          <SubmitButton />

          {state?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {state?.success && state.summary && (
             <Alert variant="default" className="bg-green-50 dark:bg-green-900/30">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-800 dark:text-green-300">AI Summary</AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-400/80">
                    <p className="mt-2 text-sm leading-relaxed">{state.summary}</p>
                </AlertDescription>
            </Alert>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
