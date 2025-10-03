import type { GenerateUpworkProposalOutput } from '@/ai/flows/generate-upwork-proposal';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, Lightbulb, Bot, StickyNote, Image as ImageIcon } from 'lucide-react';

type Props = {
  data: GenerateUpworkProposalOutput;
};

export function ProposalResults({ data }: Props) {
  return (
    <Card className="fade-in shadow-lg">
        <CardHeader>
            <CardTitle className="text-2xl font-headline">Your Generated Proposal</CardTitle>
            <CardDescription>Review the AI-generated content below and tailor it to your needs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <section>
                <h3 className="flex items-center gap-2 font-semibold mb-3 text-lg text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                    Client Needs Summary
                </h3>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                    {data.clientSummary.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </section>

            <Separator />

            <section>
                <h3 className="flex items-center gap-2 font-semibold mb-3 text-lg text-primary">
                    <Bot className="h-5 w-5" />
                    Proposal Draft
                </h3>
                <p className="whitespace-pre-wrap rounded-lg border bg-muted/30 p-4 text-foreground/80">{data.proposal}</p>
            </section>

            <Separator />

            <section>
                <h3 className="flex items-center gap-2 font-semibold mb-3 text-lg text-primary">
                    <Lightbulb className="h-5 w-5" />
                    Suggested Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-sm">{skill}</Badge>
                    ))}
                </div>
            </section>

            {data.notes && data.notes.length > 0 && (
              <>
                <Separator />
                <section>
                    <h3 className="flex items-center gap-2 font-semibold mb-3 text-lg text-primary">
                        <StickyNote className="h-5 w-5" />
                        Follow-up Questions
                    </h3>
                    <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                        {data.notes.map((note, index) => (
                            <li key={index}>{note}</li>
                        ))}
                    </ul>
                </section>
              </>
            )}

            {data.avatarPrompt && (
              <>
                <Separator />
                <section>
                    <h3 className="flex items-center gap-2 font-semibold mb-3 text-lg text-primary">
                        <ImageIcon className="h-5 w-5" />
                        Avatar Prompt
                    </h3>
                    <pre className="whitespace-pre-wrap rounded-lg border bg-muted/30 p-4">
                        <code className="font-code text-sm text-foreground/80">{data.avatarPrompt}</code>
                    </pre>
                </section>
              </>
            )}
        </CardContent>
    </Card>
  );
}
