'use client';
import { useState, useRef } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldPlus, Upload, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { getVaccineInfoFromSticker } from '@/app/actions';

const initialState = {
  success: false,
  error: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Upload />}
      {pending ? 'Scanning...' : 'Scan Sticker'}
    </Button>
  );
}

export function ScanVaccineDialog() {
  const [state, formAction] = useFormState(getVaccineInfoFromSticker, initialState);
  const [open, setOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleClose = () => {
    setOpen(false);
    formRef.current?.reset();
    // This is a trick to reset the form state
    formAction(new FormData());
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <ShieldPlus /> Scan Sticker
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={handleClose}>
        <DialogHeader>
          <DialogTitle>Scan Vaccine Sticker</DialogTitle>
          <DialogDescription>
            Upload a photo of the vaccine sticker to automatically extract information.
          </DialogDescription>
        </DialogHeader>
        <form ref={formRef} action={formAction} className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="picture">Sticker Photo</Label>
            <Input id="picture" name="file" type="file" accept="image/*" />
          </div>

          {state?.success && state.data && (
            <Alert variant="default" className="bg-green-50 dark:bg-green-900/30">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              <AlertTitle className="text-green-800 dark:text-green-300">Scan Successful!</AlertTitle>
              <AlertDescription className="text-green-700 dark:text-green-400/80">
                <ul className="mt-2 text-sm space-y-1">
                  <li><strong>Vaccine:</strong> {state.data.vaccineName}</li>
                  <li><strong>Brand:</strong> {state.data.brandName}</li>
                  <li><strong>Batch:</strong> {state.data.batchNumber}</li>
                  <li><strong>Expires:</strong> {state.data.expiryDate}</li>
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {state?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Scan Failed</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
          
          <DialogFooter>
            {!state.success && <SubmitButton />}
            <DialogClose asChild>
                <Button type="button" variant="secondary" onClick={handleClose}>
                  {state.success ? 'Close' : 'Cancel'}
                </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
