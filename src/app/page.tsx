import { Header } from '@/components/header';
import { ProposalGenerator } from '@/components/proposal-generator';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background text-foreground">
      <Header />
      <main className="flex w-full flex-1 flex-col items-center p-4 pt-8 sm:p-8">
        <ProposalGenerator />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        Powered by AI. Built with Firebase Studio.
      </footer>
    </div>
  );
}
