import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-mars-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-black/80 backdrop-blur border border-mars-red/30 rounded-lg p-8 text-center">
        <div className="text-6xl mb-4">🌌</div>
        <h2 className="text-2xl font-bold text-mars-red mb-4">
          404 - Lost in Space
        </h2>
        <p className="text-gray-300 mb-6">
          This page doesn&apos;t exist in our Mars exploration database.
        </p>
        <Link href="/">
          <Button className="bg-mars-red hover:bg-mars-rust">
            Return to Base
          </Button>
        </Link>
      </div>
    </div>
  );
}
