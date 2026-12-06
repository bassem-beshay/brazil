"use client";

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarClock } from 'lucide-react';
import TourCard from '@/components/TourCard';
import TourGroupNav from '@/components/TourGroupNav';
import ResponsiveHeroMedia from '@/components/ResponsiveHeroMedia';
import { useSiteContent } from '@/context/SiteContentContext';
import { filterToursByGroup, getTourGroup } from '@/lib/tourGroups';

export default function TourGroupPage({ params }: { params: Promise<{ group: string }> }) {
  const { group: groupSlug } = use(params);
  const { MOCK_TOURS } = useSiteContent();
  const group = getTourGroup(groupSlug);

  if (!group) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#263238]">Grupo de viagens não encontrado</h1>
        <Link href="/tours" className="text-[#0B4EA2] font-bold text-sm mt-6 inline-block">Voltar aos pacotes</Link>
      </div>
    );
  }

  const tours = filterToursByGroup(MOCK_TOURS, group.slug);
  const heroImage = tours[0]?.primary_image || MOCK_TOURS[0]?.primary_image || '/site-assets/2eee2d63670661aa.jpg';

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      <section className="relative min-h-[340px] bg-[#082F5B] flex items-end overflow-hidden">
        <ResponsiveHeroMedia src={heroImage} backdropClassName="opacity-25" imageClassName="opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061D36] via-[#082F5B]/75 to-black/35" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 w-full text-white">
          <Link href="/tours" className="inline-flex items-center gap-2 text-xs font-bold text-[#F59E0B] hover:underline mb-5">
            <ArrowLeft className="w-4 h-4" /> Todos os pacotes
          </Link>
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-blue-100">{group.eyebrow}</span>
          <h1 className="text-4xl sm:text-5xl font-bold mt-2 font-display">{group.title}</h1>
          <p className="text-sm sm:text-base text-blue-50/85 max-w-2xl mt-4 leading-relaxed">{group.shortDescription}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-8">
        <TourGroupNav compact />
      </div>

      <section className="max-w-7xl mx-auto px-6 mt-12" aria-labelledby="group-results-title">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[#F59E0B] font-bold text-[11px] uppercase tracking-widest">Roteiros selecionados</span>
            <h2 id="group-results-title" className="text-2xl sm:text-3xl font-bold text-[#263238] mt-2">{group.title}</h2>
          </div>
          <p className="text-xs text-[#546E7A] flex items-center gap-2">
            <CalendarClock className="w-4 h-4 text-[#0B4EA2]" />
            Ordenados pela próxima data de saída
          </p>
        </div>

        {tours.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {tours.map((tour) => <TourCard key={tour.id} tour={tour} />)}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-premium p-12 text-center">
            <h3 className="text-xl font-bold text-[#263238]">Novos roteiros em preparação</h3>
            <p className="text-sm text-[#546E7A] mt-3">Fale com nossa equipe para montar uma viagem personalizada nesta categoria.</p>
            <Link href="/contact#orcamento" className="inline-block bg-[#0B4EA2] text-white text-xs font-bold px-6 py-3 rounded-xl mt-6">Solicitar orçamento</Link>
          </div>
        )}
      </section>
    </div>
  );
}
