
'use server';

import {
  generateUpworkProposal,
  type GenerateUpworkProposalOutput,
} from '@/ai/flows/generate-upwork-proposal';

type FormState = {
  data: GenerateUpworkProposalOutput | null;
  error: string | null;
};

export async function generateProposalAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const jobText = formData.get('jobText') as string;

  if (!jobText || jobText.trim().length === 0) {
    return { data: null, error: 'Job description cannot be empty.' };
  }

  try {
    const result = await generateUpworkProposal({ jobText });
    return { data: result, error: null };
  } catch (e: any) {
    console.error(e);
    const errorMessage = e.message || 'An unknown error occurred during proposal generation.';
    return { data: null, error: errorMessage };
  }
}
