import Image from 'next/image';
import React from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BlogHub } from '@/components/BlogHub';
import { CtaBand } from '@/components/CtaBand';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Electronics Repair Guides and Tips for Nepal',
  description:
    'Find practical answers about phone and electronics repair, product care, accessories and smart-home setup from Himal Product and Services in Morang, Nepal.',
  ...canonicalMetadata('/blog')
};

export default function BlogHubPage() {
  return (
    <>
      <div className="pb-12 md:pb-16">
        <div className="container-page pt-6">
          <Breadcrumbs items={[{ name: 'Guides', url: '/blog' }]} />
        </div>

        <BlogHub />

        {/* Repair bench banner */}
        <section className="relative mx-auto mt-6 aspect-[16/9] w-[calc(100%-2rem)] max-w-[75rem] overflow-hidden rounded-card border border-line lg:aspect-[21/9] bg-ink">
          <Image
            src="/images/himal-repair-bench-tools-poster.webp"
            alt="Phone and tools on a repair bench, representing the repair and buying guides below"
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover"
          />
        </section>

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
