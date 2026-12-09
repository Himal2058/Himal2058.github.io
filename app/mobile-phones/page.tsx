import { Metadata } from 'next';
import MobilePhonesClient from './_client';
import { canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Mobile Phones in Itahari | Samsung, Redmi, iPhone',
  description: 'Shop smartphones in Itahari: Android phones and iPhones. Ask Himal to confirm model, price, VAT bill, MDMS status, warranty and stock.',
  alternates: { canonical: canonicalUrl('/mobile-phones') },
};

export default function MobilePhonesPage() {
  return <MobilePhonesClient />;
}
