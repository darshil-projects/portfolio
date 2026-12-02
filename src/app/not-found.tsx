import type { Metadata } from 'next';
import { NotFound } from '@/components/NotFound';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'Nothing lives at this address.',
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return <NotFound />;
}
