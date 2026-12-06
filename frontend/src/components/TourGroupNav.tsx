import Link from 'next/link';
import { ArrowUpRight, Briefcase, Crown, Earth, Plane, Route } from 'lucide-react';
import { TOUR_GROUPS } from '@/lib/tourGroups';

const icons = [Plane, Briefcase, Earth, Route, Crown];

export default function TourGroupNav({ compact = false }: { compact?: boolean }) {
  return (
    <nav aria-label="Tipos de pacotes" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {TOUR_GROUPS.map((group, index) => {
        const Icon = icons[index];
        return (
          <Link
            key={group.slug}
            href={`/tours/grupos/${group.slug}`}
            className={`group rounded-2xl border border-[#0B4EA2]/10 bg-white hover:border-[#0B4EA2]/35 hover:-translate-y-0.5 transition-all shadow-sm hover:shadow-lg ${compact ? 'p-4' : 'p-5'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#0B4EA2]/10 text-[#0B4EA2] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-[#F59E0B] transition-colors" />
            </div>
            <h2 className="font-bold text-sm text-[#263238] mt-4 leading-snug">{group.title}</h2>
            {!compact && <p className="text-[11px] text-[#546E7A] leading-relaxed mt-2">{group.shortDescription}</p>}
          </Link>
        );
      })}
    </nav>
  );
}
