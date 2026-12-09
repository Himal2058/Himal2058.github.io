import { Metadata } from 'next';
import SmartHomeClient from './_client';
import { canonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Smart Home Devices Nepal',
  description: 'Buy smart home automation devices in Itahari, Sunsari. Wi-Fi bulbs, 16A smart plugs, 2K security cameras with 1-year warranty. No hub required.',
  alternates: { canonical: canonicalUrl('/smart-home') },
};

export default function SmartHomePage() {
  return <SmartHomeClient />;
}
