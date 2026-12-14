import type { Metadata } from 'next';
import { RootDocument, siteMetadata } from '@/components/RootDocument';
import NotFound from './(site)/not-found';

// With two root layouts, unmatched URLs need their own full document.
export const metadata: Metadata = {
  metadataBase: siteMetadata.metadataBase,
  title: 'Page not found | Himal',
  icons: siteMetadata.icons
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <NotFound />
    </RootDocument>
  );
}
