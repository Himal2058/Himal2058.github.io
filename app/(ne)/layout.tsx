import { RootDocument, siteMetadata } from '@/components/RootDocument';

export const metadata = siteMetadata;

export default function NepaliLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ne">{children}</RootDocument>;
}
