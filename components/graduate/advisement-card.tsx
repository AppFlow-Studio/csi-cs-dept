import { BookOpen, Mail } from 'lucide-react';
import { getFacultyById } from '@/data/people';
import { graduateAdvisorId, graduateCatalogHref } from '@/data/programs';
import ExternalLink from '@/components/resources/external-link';
import { resourceButtonClass } from '@/components/program-page/resource-links';
import { scrollMargin } from '@/components/program-page/section';

const advisor = getFacultyById(graduateAdvisorId);

// Pastel card in the sidebar, under the page nav
export default function AdvisementCard() {
  return (
    <section
      id="advisement"
      aria-labelledby="advisement-heading"
      className={`${scrollMargin} flex flex-col gap-3 rounded-[18px] border border-blue-300/60 bg-linear-135 from-sky-200/45 to-indigo-200/35 p-4.5`}
    >
      <h2 id="advisement-heading" className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-sky-950">
        Graduate advisement
      </h2>
      <div>
        <p className="text-[15px] font-bold text-slate-900">Prof. {advisor?.name}</p>
        {advisor?.office && <p className="mt-0.5 text-[13px] text-slate-700">Office {advisor.office}</p>}
      </div>
      {advisor?.email && (
        <a
          href={`mailto:${advisor.email}`}
          className="flex items-center gap-2 text-[13px] font-semibold text-[#0369A1] [overflow-wrap:anywhere] hover:underline"
        >
          <Mail aria-hidden="true" size={15} className="flex-none" />
          {advisor.email}
        </a>
      )}
      <ExternalLink href={graduateCatalogHref} className={`${resourceButtonClass} justify-center`}>
        <BookOpen aria-hidden="true" size={16} />
        Graduate Catalog
      </ExternalLink>
    </section>
  );
}
