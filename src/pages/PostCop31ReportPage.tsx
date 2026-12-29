import { useEffect } from 'react';
import { ArrowLeft, CalendarDays, Clock, Languages, Video } from 'lucide-react';
import { POST_COP31_COVER } from '../data/postCop31';

export function PostCop31ReportPage({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = 'COP31 Reflections | MSSADO';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <article>
      <header className="border-b-4 border-[#F59E0B] bg-[#0D241C] py-14 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <button type="button" onClick={onBack} className="mb-4 inline-flex cursor-pointer items-center gap-2 text-xs font-bold tracking-wider text-[#F59E0B] uppercase hover:text-white">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Media & Publications
          </button>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">COP31 Reflections, Experiences, Lessons Learned, and the Way Forward for Afghanistan</h1>
          <p className="mt-4 text-sm text-gray-300">15 December 2026 · Online session</p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl space-y-10 px-6 py-12 text-base leading-relaxed text-gray-700 lg:py-16">
        <div className="grid items-center gap-6 md:grid-cols-5 md:gap-8">
          <p className="text-lg md:col-span-2">MSSADO invited participants to an online conversation on COP31 experiences and lessons learned, with a focus on Afghanistan’s way forward.</p>
          <figure className="overflow-hidden rounded-xl border border-gray-100 md:col-span-3">
            <img src={POST_COP31_COVER} alt="Landscape poster for the COP31 Reflections online session" className="w-full" />
            <figcaption className="px-4 py-3 text-sm text-gray-600">Session speakers · <a href="/assets/mirab/post-cop31-original-poster.png" target="_blank" rel="noreferrer" className="underline">View original poster</a></figcaption>
          </figure>
        </div>
        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold text-[#123E30]">Session details</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { Icon: CalendarDays, label: 'Tuesday, 15 December 2026' },
              { Icon: Clock, label: '5:00–6:00 PM Kabul time' },
              { Icon: Video, label: 'Online' },
              { Icon: Languages, label: 'Farsi (Persian)' },
            ].map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl bg-[#FDFBF7] p-4">
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[#0D9488]" /> {label}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold text-[#123E30]">Speakers and moderator</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li><strong>Hussain Saadat</strong> of Blue Water Association shares his journey at COY21 and COP31.</li>
            <li><strong>Sayed Ab. Baset Rahmani</strong> of MSSADO shares civil society and academia perspectives on Afghanistan’s way forward.</li>
            <li><strong>Hamida Jami</strong> moderates the discussion.</li>
          </ul>
        </section>
      </div>
    </article>
  );
}
