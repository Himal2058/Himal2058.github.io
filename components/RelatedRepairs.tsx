import Link from 'next/link';
import { areaLinks, repairHubLinks } from '@/data/repairLinks';

interface Props {
  /** Sibling services shown ahead of the main repair pages. */
  services?: { href: string; label: string }[];
  className?: string;
}

export function RelatedRepairs({ services = [], className = 'pt-8' }: Props) {
  return (
    <nav aria-label="Related repair pages" className={className}>
      <h2 className="heading-3">Related repair pages</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {[...services, ...repairHubLinks, ...areaLinks].map(link => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-brand-700 hover:border-brand-300">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
