import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <Frown className="h-24 w-24 text-primary" />
      <h2 className="mt-4 text-4xl font-bold font-headline">404 - Not Found</h2>
      <p className="mt-2 text-lg text-muted-foreground">
        Oops! The page you are looking for does not exist.
      </p>
      <Button asChild className="mt-6">
        <Link href="/dashboard">Go Back to Dashboard</Link>
      </Button>
    </div>
  );
}
