import Link from 'next/link';
import { ArrowRight, CalendarDays, Crown, Plane, Star } from 'lucide-react';
import type { TourPackage } from '@/lib/mockData';
import { getNextDeparture } from '@/lib/tourGroups';

function formatDeparture(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function TourCard({ tour }: { tour: TourPackage }) {
  const nextDeparture = getNextDeparture(tour);

  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="bg-white rounded-3xl overflow-hidden shadow-premium shadow-premium-hover border border-gray-100 block group h-full flex flex-col justify-between"
    >
      <div>
        <div className="h-60 relative w-full overflow-hidden bg-gray-100">
          <img
            src={tour.primary_image}
            alt={tour.name}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
            {tour.includes_flight && (
              <span className="bg-white/95 text-[#0B4EA2] text-[10px] font-bold px-3 py-1.5 rounded-full shadow flex items-center gap-1">
                <Plane className="w-3.5 h-3.5" /> Com aéreo
              </span>
            )}
            {tour.is_vip && (
              <span className="bg-[#F59E0B] text-[#263238] text-[10px] font-bold px-3 py-1.5 rounded-full shadow flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" /> VIP
              </span>
            )}
          </div>
          {tour.reviews_count > 0 && (
            <div className="absolute bottom-4 right-4 bg-black/70 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" /> {tour.average_rating} ({tour.reviews_count})
            </div>
          )}
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md rounded-xl px-3 py-2 text-white text-[11px] font-semibold">
            {tour.city_name}
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#0B4EA2] mb-2 gap-4">
            <span>{tour.category}</span>
            <span className="text-gray-400 font-normal whitespace-nowrap">{tour.duration_days} Dias</span>
          </div>
          <h3 className="font-bold text-lg text-[#263238] group-hover:text-[#0B4EA2] transition-colors mb-3 leading-snug">
            {tour.name}
          </h3>
          <p className="text-xs text-[#546E7A] line-clamp-2 font-light leading-relaxed mb-4">{tour.description}</p>
          {nextDeparture ? (
            <p className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 rounded-xl px-3 py-2 flex items-center gap-2">
              <CalendarDays className="w-4 h-4" /> Próxima saída: {formatDeparture(nextDeparture)}
            </p>
          ) : (
            <p className="text-[11px] text-gray-500 bg-gray-50 rounded-xl px-3 py-2">Saídas sob consulta</p>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-gray-50 flex justify-between items-center gap-3">
        <div>
          <span className="text-[10px] text-gray-400 block">A partir de</span>
          <span className="font-bold text-xl text-[#0B4EA2]">
            {Number(tour.base_price) > 0 ? `$${tour.base_price}` : 'Consulte'}{' '}
            <span className="text-xs font-normal text-gray-500">USD</span>
          </span>
        </div>
        <span className="bg-gray-50 group-hover:bg-[#0B4EA2] group-hover:text-white transition-all text-[#0B4EA2] text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1 whitespace-nowrap">
          Ver Roteiro <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
