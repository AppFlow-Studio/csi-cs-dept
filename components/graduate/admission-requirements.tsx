import { msProgram } from '@/data/programs';
import { Subsection } from '@/components/program-page/section';

export default function AdmissionRequirements() {
  return (
    <Subsection id="admission-requirements" title="Admission Requirements">
      {/* One box with divider lines between rows, like the original site's tables */}
      <ol className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {msProgram.admissionRequirements.map((requirement, index) => (
          <li key={requirement.text} className="flex gap-4 px-4 py-3">
            {/* The <ol> already gives screen readers the number, so this visible one is hidden from them */}
            <span aria-hidden="true" className="w-5 shrink-0 text-right font-bold tabular-nums text-[#0369A1]">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1 text-base leading-relaxed text-slate-700">
              {requirement.text}
              {requirement.details && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] marker:text-slate-400">
                  {requirement.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      {msProgram.admissionNotes.map((note) => (
        <p key={note} className="max-w-3xl text-pretty text-base leading-relaxed text-slate-700">
          {note}
        </p>
      ))}
    </Subsection>
  );
}
