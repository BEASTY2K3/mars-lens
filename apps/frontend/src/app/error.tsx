'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-mars-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-black/80 backdrop-blur border border-mars-red/30 rounded-lg p-8 text-center">
        <div className="text-6xl mb-4 text-mars-red">!</div>
        <h2 className="text-2xl font-bold text-mars-red mb-4">
          Something went wrong!
        </h2>
        <p className="text-gray-300 mb-6">
          {error.message || 'An unexpected error occurred while exploring Mars.'}
        </p>
        <div className="flex gap-4 justify-center">
          <Button
            onClick={reset}
            className="bg-mars-red hover:bg-mars-rust"
          >
            Try Again
          </Button>
          <Button
            onClick={() => window.location.href = '/'}
            variant="outline"
            className="border-mars-red text-white hover:bg-mars-red/20"
          >
            Go Home
          </Button>
        </div>
      </div>
    </div>
  );
}
