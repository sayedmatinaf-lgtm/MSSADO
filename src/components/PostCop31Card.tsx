import { ArrowUpRight } from 'lucide-react';
import { POST_COP31_COVER, POST_COP31_ROUTE } from '../data/postCop31';

export function PostCop31Card() {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl">
      <img src={POST_COP31_COVER} alt="Landscape poster for the COP31 Reflections online session" className="aspect-[1040/640] w-full object-contain" />
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs font-semibold text-[#0D9488]">Online Session · December 2026</p>
        <h3 className="mb-3 font-heading text-xl font-bold leading-snug text-gray-900">COP31 Reflections and the Way Forward for Afghanistan</h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">An online discussion on COP31 experiences, lessons learned and perspectives from Afghan civil society and academia.</p>
        <a href={`#${POST_COP31_ROUTE}`} className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs font-bold text-[#9A5200] hover:text-[#123E30]">
          Explore Report <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
