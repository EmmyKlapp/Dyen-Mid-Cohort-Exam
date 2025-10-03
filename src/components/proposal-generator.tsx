
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateProposalAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ProposalResults } from '@/components/proposal-results';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        'Generate Proposal'
      )}
    </Button>
  );
}

export function ProposalGenerator() {
  const [state, formAction] = useFormState(generateProposalAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: state.error,
      });
    }
  }, [state.error, toast]);


  return (
    <div className="w-full max-w-4xl space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Upwork Proposal Generator</CardTitle>
          <CardDescription>
            Paste the Upwork job description below and our AI will craft a professional proposal for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <Textarea
              name="jobText"
              rows={12}
              placeholder="Paste the job description here..."
              required
              className="resize-y"
              aria-label="Job Description"
            />
            <div className="flex justify-end pt-2">
                <SubmitButton />
            </div>
          </form>
        </CardContent>
      </Card>

      {state.data && <ProposalResults data={state.data} />}
    </div>
  );
}
