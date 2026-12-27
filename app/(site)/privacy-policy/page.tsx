import React from 'react';
import { LegalPage } from '@/components/LegalPage';
import { siteConfig } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Privacy Policy: How We Use Your Information',
  description:
    'What information Himal Product and Services collects from this website and from repair work, why it is needed, and how it is used. We do not sell your details.',
  ...canonicalMetadata('/privacy-policy'),
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalPage
        title="Privacy policy"
        intro="What we collect, why we need it, and what we do not do with it."
        updated="October 2026"
        breadcrumb={{ name: 'Privacy policy', url: '/privacy-policy' }}
        actions={[
          { href: '/repair-policy', label: 'Repair policy' },
          { href: '/terms-and-conditions', label: 'Terms and conditions' },
          { href: '/contact', label: 'Contact the shop' }
        ]}
      >
        <h2>What we collect</h2>
        <p>
          If you send a message through the contact form, the details go into WhatsApp so the shop can reply.
          That is your name, phone number, device model and the fault you describe. If you ask for delivery,
          we also need an address.
        </p>

        <h2>How it is used</h2>
        <p>
          Only to answer you, update you on a repair, or send an order. We do not sell or share your details
          with advertisers.
        </p>

        <h2>Your phone during a repair</h2>
        <p>
          Nobody at the bench opens your gallery, messages, email or banking apps. Screen, battery and port
          work does not need the phone unlocked. Android Maintenance Mode is a good option if you would rather
          leave a lock in place.
        </p>

        <h2>Cookies</h2>
        <p>
          This site uses Google Tag Manager to load the measurement tags configured by the shop. Those tags may
          collect basic page, browser and device information to understand how the site is used. The shop does not
          sell contact details from repair requests or orders to advertisers.
        </p>

        <h2>Chat assistant</h2>
        <p>
          If you use the Ask chat on this site, the questions you type are sent to an AI provider (such as Google
          or Anthropic) so it can write an answer, and the provider may keep them and, on free plans, have them
          reviewed by people. The shop does not store the chat. Please do not type passwords, ID numbers or other
          personal details into it; call or WhatsApp the shop instead.
        </p>

        <h2>Microsoft Clarity</h2>
        <p>
          This site uses Microsoft Clarity to understand how visitors use the pages. Clarity may record
          anonymous session replays, clicks and scrolling, and set cookies to measure visits. We use it only
          to improve the website and do not use it to collect your repair or order details. You can opt out
          of Clarity using the opt-out link on Microsoft&rsquo;s website or by blocking third-party cookies
          in your browser.
        </p>

        <h2>Questions</h2>
        <p>
          Email <strong>{siteConfig.email}</strong> or call <strong>{siteConfig.phone}</strong>.
        </p>

        <h2>How long we keep it</h2>
        <p>
          Message and repair details are kept only as long as needed to complete the repair or order,
          then removed from the shop&rsquo;s working inbox. WhatsApp keeps its own copy under its own
          terms.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask for a copy of the details you gave us, or ask us to delete them, by emailing
          <strong>{siteConfig.email}</strong> or calling <strong>{siteConfig.phone}</strong>.
        </p>
      </LegalPage>
    </>
  );
}
