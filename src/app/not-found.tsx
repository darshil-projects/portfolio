import type { Metadata } from 'next';
import { NotFound } from '@/components/NotFound';
import { NOT_FOUND } from '@/data/pages';

export const metadata: Metadata = {
  ...NOT_FOUND,
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return <NotFound />;
}
