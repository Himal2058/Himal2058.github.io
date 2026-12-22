import type { Metadata } from 'next';
import { RootDocument, siteMetadata } from '@/components/RootDocument';

export const metadata: Metadata = {
  ...siteMetadata,
  openGraph: { ...siteMetadata.openGraph, locale: 'ne_NP' }
};

export default function NepaliLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ne">{children}</RootDocument>;
}
