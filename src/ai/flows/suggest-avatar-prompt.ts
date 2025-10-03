'use server';

/**
 * @fileOverview An AI agent for suggesting avatar prompts based on a job description.
 *
 * - suggestAvatarPrompt - A function that generates an avatar prompt.
 * - SuggestAvatarPromptInput - The input type for the suggestAvatarPrompt function.
 * - SuggestAvatarPromptOutput - The return type for the suggestAvatarPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAvatarPromptInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to generate an avatar prompt for.'),
});
export type SuggestAvatarPromptInput = z.infer<typeof SuggestAvatarPromptInputSchema>;

const SuggestAvatarPromptOutputSchema = z.object({
  avatarPrompt: z
    .string()
    .describe('A prompt that can be used to generate an avatar image.'),
});
export type SuggestAvatarPromptOutput = z.infer<typeof SuggestAvatarPromptOutputSchema>;

export async function suggestAvatarPrompt(
  input: SuggestAvatarPromptInput
): Promise<SuggestAvatarPromptOutput> {
  return suggestAvatarPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAvatarPromptPrompt',
  input: {schema: SuggestAvatarPromptInputSchema},
  output: {schema: SuggestAvatarPromptOutputSchema},
  prompt: `You are an expert at generating avatar prompts based on job descriptions.

  Given the following job description, generate a single sentence avatar prompt that can be used to generate an avatar image.

  Job Description: {{{jobDescription}}}
  `,
});

const suggestAvatarPromptFlow = ai.defineFlow(
  {
    name: 'suggestAvatarPromptFlow',
    inputSchema: SuggestAvatarPromptInputSchema,
    outputSchema: SuggestAvatarPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
