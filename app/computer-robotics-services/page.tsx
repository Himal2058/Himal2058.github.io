import { RelatedGuides } from '@/components/RelatedGuides';
import { guidesForPath } from '@/data/relatedGuides';
import { BenchMedia } from '@/components/BenchMedia';

const benchPhotos = [
  { src: '/images/bench/laptop-motherboard-cooling-fan.webp', alt: 'Laptop opened showing the motherboard and cooling fan during repair', caption: 'Laptop opened to clean the fan and check the board' },
  { src: '/images/bench/laptop-base-opened-for-repair.webp', alt: 'Laptop with the bottom cover removed on the repair bench', caption: 'Base cover off for a laptop inspection' },
  { src: '/images/bench/desktop-pc-motherboard-check.webp', alt: 'Desktop PC motherboard being checked inside the case', caption: 'Desktop PC motherboard check' },
  { src: '/images/bench/desktop-pc-power-cable-check.webp', alt: 'Desktop PC power supply cables checked during repair', caption: 'Power supply and cable checks' },
  { src: '/images/bench/arduino-motor-driver-shield-project.webp', alt: 'Arduino board with a motor driver shield for a student robotics project', caption: 'Arduino motor driver build for a student project' },
];
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bot, Code2, Laptop, MapPin, MessageSquare, ShieldCheck, Wrench } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FAQAccordion } from '@/components/FAQAccordion';
import { siteConfig, getWhatsAppLink } from '@/data/siteConfig';
import { canonicalMetadata } from '@/lib/seo';

export const metadata = {
  title: 'Laptop Repair Morang Nepal',
  description: 'Laptop and computer repair near Itahari: faults, setup, coding and robotics projects in Sundarharaincha, Morang. Confirm availability first.',
  ...canonicalMetadata('/computer-robotics-services')
};

const services = [
  { icon: Wrench, title: 'Laptop and PC repair enquiries', text: 'Describe power, startup, display, keyboard, charging, storage, software or connection problems. The shop confirms which faults it can assess.' },
  { icon: Laptop, title: 'Computer setup', text: 'Ask about a new or reset computer, essential settings, peripherals, updates and basic connectivity. Bring the model and your intended use.' },
  { icon: Code2, title: 'Coding project support', text: 'Share the language, task brief, current code and error. Support scope, learning goals, schedule and cost are agreed before work.' },
  { icon: Bot, title: 'Robotics project enquiries', text: 'Discuss a school, personal or prototype project. Include controller or board, sensors, motors, code status, deadline and available parts.' }
];

const faqs = [
  { question: 'Where are computer and robotics enquiries handled?', answer: 'Himal Product & Services is based in Sundarharaincha-4, Morang, near the Itahari corridor. Contact the shop first to confirm whether your particular computer or project can be supported.' },
  { question: 'Do you repair every laptop or PC model?', answer: 'Availability depends on the model, symptoms, parts and tools needed. Send the manufacturer, model number and a short description before bringing the device.' },
  { question: 'What should I send about a coding or robotics project?', answer: 'Share the goal, assignment or project brief, board and components, programming language, what already works, the issue, and your deadline. Do not send passwords or private account credentials.' },
  { question: 'Can I get an estimate before work begins?', answer: 'Yes. The shop discusses the proposed scope, parts, timing and estimate first. Work starts only after you accept the agreed plan.' },
  { question: 'Can you help remotely from another district?', answer: 'Ask first. Remote help, courier handling and project availability depend on the task and should be agreed before sharing a device or sending components.' }
];

export default function ComputerRoboticsServicesPage() {
  const message = 'Namaste Himal Product & Services, I want to ask about computer or project support. Service: __. Device or project: __. Model/board: __. Issue or goal: __. Town: __. Preferred timing: __.';

  return <div className="pb-16">
    <div className="container-page pt-6"><Breadcrumbs items={[{ name: 'Computer, coding and robotics services', url: '/computer-robotics-services' }]} /></div>
    <section className="premium-hero repair-hero mt-4 border-y border-line"><div className="container-page py-10 md:py-16"><div className="hero-content max-w-3xl rounded-3xl border border-white/15 bg-slate-950/85 p-6 shadow-2xl backdrop-blur-md sm:p-9">
      <p className="hero-kicker"><span className="hero-kicker-dot" /> COMPUTER · CODING · ROBOTICS · KOSHI PROVINCE</p>
      <h1 className="display-1 mt-4">Laptop and PC repair, setup and practical project support.</h1>
      <p className="lede mt-4">Himal Product &amp; Services takes enquiries about laptop and PC repair or setup, coding assistance and robotics projects. We discuss the device or project, confirm what is available, and agree the scope and estimate before starting.</p>
      <p className="mt-3 text-sm text-white/80" lang="ne">ल्यापटप/कम्प्युटरको समस्या वा कोडिङ र रोबोटिक्स परियोजनाबारे विवरण पठाउनुहोस्।</p>
      <div className="mt-5 flex flex-wrap gap-3"><a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageSquare className="size-4" aria-hidden="true" /> Ask about your device or project</a><a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><MapPin className="size-4" aria-hidden="true" /> Shop directions</a></div>
      <p className="mt-4 flex items-start gap-2 text-sm text-white/80"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-cyan-200" aria-hidden="true" /> You approve the agreed work and estimate before paid work starts.</p>
    </div></div></section>

    <section className="section"><div className="container-page"><div className="mx-auto max-w-3xl text-center"><p className="eyebrow">Support that starts with your goal</p><h2 className="display-2 mt-2">What computer and technology project can we discuss?</h2><p className="lede mt-3">The workshop is in Sundarharaincha-4, Morang, serving enquiries from the Itahari and eastern Nepal area. Each job is checked individually; availability is confirmed before travel or parts are arranged.</p></div>
      <div className="mx-auto mt-7 grid max-w-5xl gap-4 sm:grid-cols-2">{services.map(({ icon: Icon, title, text }) => <article key={title} className="card premium-card p-5 sm:p-6"><span className="icon-tile size-11 rounded-xl"><Icon className="size-5" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}</div>
      <figure className="mx-auto mt-6 max-w-5xl overflow-hidden rounded-card border border-line bg-surface">
        <div className="relative aspect-[16/9] bg-canvas">
          <Image
            src="/images/laptop-motherboard-repair.webp"
            alt="Laptop motherboard being inspected with a magnifier and tweezers"
            fill
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="p-3 text-xs leading-5 text-muted">Illustrative example of board-level inspection. Send the exact model and symptoms so we can confirm whether it can be assessed here.</figcaption>
      </figure>
    </div></section>

    <section className="section border-y border-line bg-surface"><div className="container-page"><div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
      <div><p className="eyebrow">Prepare a useful enquiry</p><h2 className="display-2 mt-2">What information helps us check your request?</h2><ul className="mt-4 space-y-3 text-sm leading-6 text-ink-soft"><li><strong>For a laptop or PC:</strong> brand, exact model, operating system if known, symptoms, recent changes and a photo of any error.</li><li><strong>For setup:</strong> device and accessories, intended use, software needs and where you are located.</li><li><strong>For coding:</strong> language, project goal, the error and the smallest relevant code sample.</li><li><strong>For robotics:</strong> controller board, sensors or motors, power supply, wiring photo, code status and deadline.</li></ul></div>
      <aside className="rounded-card border border-line bg-white p-5 sm:p-6"><p className="eyebrow">Privacy and expectations</p><h2 className="mt-2 text-xl font-semibold text-ink">Keep your accounts and data safe</h2><p className="mt-3 text-sm leading-6 text-muted">Back up important files before computer repair. Avoid sending passwords, payment details or private keys in chat. For project support, share only the code and materials needed for the agreed task. Confirm any parts, timeline and fees with the shop first.</p><a className="btn-primary mt-5 w-full" target="_blank" rel="noopener noreferrer" href={getWhatsAppLink(message)}>Send a project enquiry <ArrowRight className="size-4" aria-hidden="true" /></a><p className="mt-3 text-xs text-muted">Workshop location: {siteConfig.address.street}, Morang. Call to confirm a visit.</p></aside>
    </div></div></section>

    <section className="section"><div className="container-page"><div className="mx-auto max-w-3xl"><p className="eyebrow">Common questions</p><h2 className="display-2 mt-2">Before booking computer or robotics help</h2><div className="mt-5"><FAQAccordion faqs={faqs} /></div><div className="mt-6 flex flex-wrap gap-4"><Link href="/electronics-repair" className="link-arrow">Other electronics repair <ArrowRight className="size-4" aria-hidden="true" /></Link><Link href="/contact" className="link-arrow">Website enquiry form <ArrowRight className="size-4" aria-hidden="true" /></Link></div></div></div></section><div className="container-page pb-4"><BenchMedia heading="Laptop, PC and Arduino work from our bench" intro="Real photos of computer repair and robotics project work at Himal Electronics in Sundarharaincha." photos={benchPhotos} /></div><div className="pb-10"><RelatedGuides slugs={guidesForPath('/computer-robotics-services')} heading="Laptop and computer guides" className="container-page" /></div>
      
  </div>;
}
