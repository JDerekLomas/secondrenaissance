import Link from 'next/link';
import { SIGN_IN_CLOSED } from '@/lib/AuthContext';

export default function SignInClosed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf7f2] px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-serif text-[#1a1612] mb-4">Sign-in is closed</h1>
        <p className="text-[#5c5c5c] mb-6">{SIGN_IN_CLOSED}</p>
        <Link href="/" className="text-[#9e4a3a] hover:underline">
          Back to Second Renaissance
        </Link>
      </div>
    </div>
  );
}
