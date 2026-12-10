import { ArrowUpRight } from 'lucide-react';
import { COP31_PHOTOS, COP31_ROUTE } from '../data/cop31';

export function Cop31Card() {
  const cover = COP31_PHOTOS[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <img
        src={cover.src}
        alt={cover.caption}
        className="aspect-[406/240] w-full object-cover"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs font-semibold text-[#0D9488]">Global Engagement · November 2026</p>
        <h3 className="mb-3 font-heading text-xl leading-snug font-bold text-gray-900">MSSADO at COP31, Antalya</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
          MSSADO co-organised the only COP31 side event on Afghanistan, on climate change, migration and displacement, and shared its satellite-based risk platform with UN, research and regional partners.
        </p>
        <a
          href={`#${COP31_ROUTE}`}
          aria-label="Explore Report: MSSADO at COP31, Antalya"
          className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-bold text-[#9A5200] hover:text-[#123E30]"
        >
          Explore Report
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
