'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating Upwork proposals based on a job description.
 *
 * - generateUpworkProposal - A function that takes a job description as input and returns a generated Upwork proposal.
 * - GenerateUpworkProposalInput - The input type for the generateUpworkProposal function.
 * - GenerateUpworkProposalOutput - The return type for the generateUpworkProposal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateUpworkProposalInputSchema = z.object({
  jobText: z.string().describe('The job description pasted by the user.'),
});
export type GenerateUpworkProposalInput = z.infer<typeof GenerateUpworkProposalInputSchema>;

const GenerateUpworkProposalOutputSchema = z.object({
  clientSummary: z.array(z.string()).describe('A summary of the client needs derived from the job description.'),
  proposal: z.string().describe('A draft of the Upwork proposal.'),
  skills: z.array(z.string()).describe('A list of suggested skills relevant to the job.'),
  notes: z.array(z.string()).optional().describe('Follow-up questions for the client.'),
  avatarPrompt: z.string().optional().describe('A prompt for generating an avatar image.'),
});
export type GenerateUpworkProposalOutput = z.infer<typeof GenerateUpworkProposalOutputSchema>;

export async function generateUpworkProposal(input: GenerateUpworkProposalInput): Promise<GenerateUpworkProposalOutput> {
  return generateUpworkProposalFlow(input);
}

const knowledgeBase = [
  {
    "exampleType": "UpworkProposal",
    "title": "React Native App Development",
    "jobSummary": "Client needs a cross-platform mobile app using React Native, API integration, and offline support.",
    "proposal": "Hello — I’m a mobile developer with 5 years’ experience building React Native apps. I will develop your app with API integration, offline caching, and smooth UI transitions. I’ll deliver working builds for both iOS and Android, documentation, and 1 week of support post-launch.",
    "skills": ["React Native", "JavaScript", "REST API", "Offline Storage", "UI/UX"],
    "notes": ["Do you have UI mockups or wireframes?", "Which APIs will we integrate?", "What is your launch timeline?"]
  },
  {
    "exampleType": "UpworkProposal",
    "title": "SEO Content Writing",
    "jobSummary": "Client needs blog posts and web copy optimized for SEO, targeting specific keywords in the tech niche.",
    "proposal": "Hi there — I’m a content writer with 4 years of SEO experience. I will write 3 blog posts and web copy optimized around your target keywords, conduct keyword research, and provide meta titles/descriptions. I’ll deliver drafts in Google Docs for your review.",
    "skills": ["SEO", "Content Writing", "Keyword Research", "WordPress", "Google Docs"],
    "notes": ["What are your target keywords?", "Which tone / brand voice do you prefer?"]
  }
];

const systemPrompt = `You are an expert Upwork/contract proposal writer and consultant. Use the knowledge base provided below as reference examples to match professional tone and structure.\n\nKNOWLEDGE BASE:\n${JSON.stringify(knowledgeBase)}\n\nFollow these rules:\n1.  Output must be **valid JSON only** (no extra commentary or prose).\n2.  The JSON object must contain these fields: "clientSummary" (2-3 bullet strings), "proposal" (4-8 short, professional sentences), "skills" (at least 5 relevant strings), "notes" (0-3 follow-up questions), and "avatarPrompt" (one sentence for an image generator).\n3.  Keep proposals concise, client-focused, and highly professional.`

const generateUpworkProposalPrompt = ai.definePrompt({
  name: 'generateUpworkProposalPrompt',
  input: {schema: GenerateUpworkProposalInputSchema},
  output: {schema: GenerateUpworkProposalOutputSchema},
  prompt: `${systemPrompt}\n\nUSER MESSAGE: {{{jobText}}}`, // using template literals
});

const generateUpworkProposalFlow = ai.defineFlow(
  {
    name: 'generateUpworkProposalFlow',
    inputSchema: GenerateUpworkProposalInputSchema,
    outputSchema: GenerateUpworkProposalOutputSchema,
  },
  async input => {
    const {output} = await generateUpworkProposalPrompt(input);
    return output!;
  }
);
