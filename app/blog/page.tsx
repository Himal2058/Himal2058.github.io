import Image from 'next/image';
import React from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BlogHub } from '@/components/BlogHub';
import { CtaBand } from '@/components/CtaBand';

export const metadata = {
  title: 'Electronics Repair and Buying Guides | Himal Electronics',
  description:
    'Find practical answers about phone and electronics repair, product care, accessories and smart-home setup from Himal Product and Services in Morang, Nepal.',
  alternates: { canonical: 'https://himalelectronics.vercel.app/blog' }
};

export default function BlogHubPage() {
  return (
    <>
      <div className="pb-12 md:pb-16">
        <div className="container-page pt-6">
          <Breadcrumbs items={[{ name: 'Guides', url: '/blog' }]} />
        </div>

        {/* Decorative banner */}
        <section className="relative mt-6 aspect-[16/9] overflow-hidden rounded-card border border-line bg-ink">
          <Image
            src="/images/hero-server-circuit.webp"
            alt="Glowing electronic circuits representing the topics covered in these guides"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        </section>

        <BlogHub />

        <div className="mt-8">
          <CtaBand
            title="Question the guides do not answer?"
            description="Send the device model and the symptom. You will get an answer from someone at the bench."
            whatsappMessage="Hello Himal Product & Services, I read a guide on your website and have a question: "
          />
        </div>
      </div>
    </>
  );
}
