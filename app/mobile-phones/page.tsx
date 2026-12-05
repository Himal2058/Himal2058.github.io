import { Metadata } from 'next';
import MobilePhonesClient from './_client';

export const metadata: Metadata = {
  title: 'Mobile Phones in Itahari | Samsung, Redmi, iPhone',
  description: 'Shop smartphones in Itahari, Sunsari, including Android phones and iPhones. Ask Himal to confirm current model, price, VAT bill, MDMS status, warranty and stock before ordering.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/mobile-phones' },
};

export default function MobilePhonesPage() {
  return <MobilePhonesClient />;
}
