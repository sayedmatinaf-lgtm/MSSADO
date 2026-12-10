import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { COP31_PHOTOS } from '../data/cop31';

const highlights = [
  {
    title: 'Side event on Afghanistan',
    text: 'On 17 November, MSSADO and five other Afghan civil society organisations, in cooperation with the UN, held "Climate Change, Migration and Displacement in Afghanistan". It was the only COP31 side event dedicated to Afghanistan. Mr. Rahmani spoke on the panel about how drought, floods, water scarcity and the loss of farming livelihoods drive displacement.',
  },
  {
    title: 'Key facts presented',
    text: '52% of displacement in Afghanistan is linked to climate and environment, and 1.69 million Afghans have been forced to move by climate pressures on their livelihoods (IOM, 2025).',
  },
  { title: 'Regional cooperation', text: 'MSSADO joined discussions on climate cooperation between Afghanistan and Central Asia.' },
  {
    title: 'Learning',
    text: 'sessions on loss and damage, adaptation finance from development banks, climate mobility, early warning for glacier floods, and women in water governance.',
  },
  {
    title: 'Partnerships',
    text: "about 30 meetings with UN agencies, universities, research institutes and regional organisations. The MSSADO–Chashma-Sar satellite platform drew strong interest, and MSSADO registered its interest in UNESCO-IHP's Green Water Initiative.",
  },
];

function ReportPhoto({ photo, eager = false }: { photo: (typeof COP31_PHOTOS)[number]; eager?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-gray-100">
      <img src={photo.src} alt={photo.caption} loading={eager ? 'eager' : 'lazy'} className="w-full" />
      <figcaption className="px-4 py-3 text-sm text-gray-600">{photo.caption}</figcaption>
    </figure>
  );
}

export function Cop31ReportPage({ onBack }: { onBack: () => void }) {
  const [cover, speakingWithModerator, speakingCloseup, venue, flyer, sessions] = COP31_PHOTOS;

  useEffect(() => {
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = 'MSSADO at COP31 | MSSADO';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <article>
      <header className="border-b-4 border-[#F59E0B] bg-[#0D241C] py-14 text-white lg:py-18">
        <div className="mx-auto max-w-5xl px-6">
          <button type="button" onClick={onBack} className="mb-4 inline-flex cursor-pointer items-center gap-2 text-xs font-bold tracking-wider text-[#F59E0B] uppercase hover:text-white">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to Media & Publications
          </button>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            MSSADO at COP31: Bringing Afghanistan's Climate and Water Risks to the Global Stage
          </h1>
          <p className="mt-4 text-sm text-gray-300">13–20 November 2026 · Antalya, Türkiye</p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-10 px-6 py-12 text-base leading-relaxed text-gray-700 lg:py-16">
        <div className="grid items-center gap-6 md:grid-cols-5 md:gap-8">
          <p className="text-lg md:col-span-2">MSSADO took part in COP31, the UN Climate Change Conference, in Antalya, Türkiye. Our Founder & CEO, Sayed Abdul Baset Rahmani, represented the organisation.</p>
          <div className="md:col-span-3">
            <ReportPhoto photo={cover} eager />
          </div>
        </div>

        <section>
          <h2 className="mb-4 font-heading text-2xl font-bold text-[#123E30]">Highlights</h2>
          <div className="grid items-start gap-6 md:grid-cols-3 md:gap-8">
            <div className="space-y-6 md:col-span-2">
              <ul className="list-disc space-y-4 pl-5">
                {highlights.slice(0, 2).map(({ title, text }) => (
                  <li key={title}><strong>{title}:</strong> {text}</li>
                ))}
              </ul>
              <div className="grid items-start gap-4 sm:grid-cols-2">
                <ReportPhoto photo={speakingWithModerator} />
                <ReportPhoto photo={speakingCloseup} />
              </div>
            </div>
            <ReportPhoto photo={flyer} />
          </div>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-5 md:gap-8">
            <div className="md:col-span-2">
              <ReportPhoto photo={venue} />
            </div>
            <ul className="list-disc space-y-4 pl-5 md:col-span-3">
              {highlights.slice(2).map(({ title, text }) => (
                <li key={title}><strong>{title}:</strong> {text}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="grid items-center gap-6 md:grid-cols-5 md:gap-8">
          <section className="md:col-span-2">
            <h2 className="mb-3 font-heading text-2xl font-bold text-[#123E30]">Our message</h2>
            <p>Fragile countries face the highest climate risks but receive the least adaptation finance. Afghan-owned data, community early warning and water security must guide where support goes.</p>
          </section>
          <div className="md:col-span-3">
            <ReportPhoto photo={sessions} />
          </div>
        </div>

        <section>
          <h2 className="mb-3 font-heading text-2xl font-bold text-[#123E30]">Next steps</h2>
          <p>We are following up each new partnership and sharing the lessons with AWAP members, Jami University and Afghan civil society. We are also seeking support for Dari and Pashto versions of our climate and water bulletins.</p>
        </section>

      </div>
    </article>
  );
}
