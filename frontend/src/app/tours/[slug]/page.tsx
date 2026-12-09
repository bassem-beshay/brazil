"use client";

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Calendar, Check, CircleDollarSign, Clock3, CreditCard, Heart,
  MapPin, MessageCircle, Navigation, Plane, PlaneLanding, PlaneTakeoff, Sparkles, Star, X,
} from 'lucide-react';
import type { TourPackage } from '@/lib/mockData';
import { useSiteContent } from '@/context/SiteContentContext';
import ResponsiveHeroMedia from '@/components/ResponsiveHeroMedia';

const sectionLinks = [
  ['visao-geral', 'Visão Geral'],
  ['destaques', 'Destaques'],
  ['roteiro', 'Roteiro'],
  ['inclui', 'Inclui'],
  ['valores', 'Valores'],
  ['partidas', 'Partidas'],
  ['condicoes', 'Condições'],
  ['mapa', 'Mapa'],
] as const;

function formatUsd(value: string | null | undefined) {
  if (!value) return 'Consulte-nos';
  return `USD ${Number(value).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatBrl(value: string | null | undefined) {
  if (!value) return null;
  return `R$ ${Number(value).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

function formatTravelPoint(city?: string, airport?: string) {
  if (city && airport) return `${city} (${airport})`;
  return city || airport || 'local a confirmar';
}

export default function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { MOCK_TOURS } = useSiteContent();
  const resolvedParams = use(params);
  const router = useRouter();
  const tour = MOCK_TOURS.find((item) => item.slug === resolvedParams.slug);
  const [wishlisted, setWishlisted] = useState(false);
  const [showMap, setShowMap] = useState(false);

  if (!tour) {
    return (
      <main className="min-h-[70vh] bg-[#F8F9FA] px-6 py-24 flex items-center justify-center">
        <div className="max-w-xl rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-premium">
          <h1 className="text-3xl font-bold text-[#263238]">Pacote não encontrado</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#546E7A]">
            Este pacote não está mais disponível. Consulte o catálogo para conhecer as viagens atuais.
          </p>
          <Link
            href="/tours"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#0B4EA2] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#083B7A]"
          >
            <ArrowLeft className="h-4 w-4" /> Ver pacotes disponíveis
          </Link>
        </div>
      </main>
    );
  }

  const selectPackage = (pkg: NonNullable<TourPackage['packages']>[number]) => {
    localStorage.setItem('checkout_package', JSON.stringify({
      tour_id: tour.id,
      tour_name: tour.name,
      package_id: pkg.id,
      package_title: pkg.title,
      start_date: pkg.start_date,
      end_date: pkg.end_date,
      price: pkg.price_per_person,
    }));
    router.push('/booking/checkout');
  };

  const highlights = tour.highlights?.length
    ? tour.highlights
    : (tour.itinerary || []).slice(0, 5).map((day) => day.title);
  const departures = [...(tour.packages || [])].sort((left, right) => left.start_date.localeCompare(right.start_date));
  const today = new Date().toISOString().slice(0, 10);
  const nextDeparture = departures.find((pkg) => pkg.status === 'active' && pkg.end_date >= today)
    || departures.find((pkg) => pkg.status === 'active')
    || departures[0];
  const hasFlightRoute = Boolean(
    tour.departure_city || tour.departure_airport || tour.return_city || tour.return_airport,
  );
  const conditions = tour.conditions?.length ? tour.conditions : [
    'Valores, disponibilidade e serviços estão sujeitos à confirmação no momento da reserva.',
    'A ordem das visitas pode ser ajustada por razões técnicas ou operacionais, preservando os serviços incluídos.',
  ];
  const mapSource = tour.map_embed_url || `https://www.google.com/maps?q=${encodeURIComponent(`${tour.city_name}, ${tour.country}`)}&output=embed`;

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      <section className="relative h-[58vh] min-h-[430px] bg-[#1A252C] flex items-end overflow-hidden">
        <ResponsiveHeroMedia src={tour.primary_image} alt={tour.name} backdropClassName="opacity-45" imageClassName="opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B30] via-black/35 to-black/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 w-full text-white">
          <Link href="/tours" className="inline-flex items-center gap-1.5 text-xs text-[#F59E0B] hover:underline font-bold mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Voltar ao Catálogo de Pacotes
          </Link>
          <div className="flex justify-between items-end flex-wrap gap-4">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-[#0B4EA2] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{tour.category}</span>
                {tour.includes_flight && <span className="bg-white/95 text-[#0B4EA2] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"><Plane className="w-3.5 h-3.5" /> Aéreo incluído</span>}
                <span className="text-[#F59E0B] text-xs font-bold flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-current" /> {tour.average_rating} ({tour.reviews_count} avaliações)</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3 font-display">{tour.name}</h1>
              <p className="text-gray-100 text-xs sm:text-sm font-light">{tour.city_name} &bull; <strong>{tour.duration_days} Dias</strong> &bull; Nível: <strong>{tour.difficulty}</strong></p>
            </div>
            <button onClick={() => setWishlisted(!wishlisted)} className={`p-3.5 rounded-full bg-white/15 backdrop-blur-md shadow-md transition-all ${wishlisted ? 'text-[#EC407A]' : 'text-white hover:text-[#F59E0B]'}`} title="Salvar nos Favoritos">
              <Heart className="w-6 h-6" fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </section>

      <nav aria-label="Seções do pacote" className="sticky top-20 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <div className="flex min-w-max">
            {sectionLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="px-4 py-4 text-xs font-bold text-[#546E7A] hover:text-[#0B4EA2] hover:bg-blue-50 transition-colors">{label}</a>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <section id="visao-geral" className="scroll-mt-40 bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-gray-100">
            <span className="text-[#F59E0B] font-bold text-[11px] uppercase tracking-widest">Conheça a experiência</span>
            <h2 className="text-2xl font-bold text-[#263238] mt-2 mb-4">Visão Geral do Pacote</h2>
            {tour.includes_flight && hasFlightRoute && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6" aria-label="Datas e aeroportos da viagem">
                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                  <div className="flex items-center gap-2 text-[#0B4EA2]">
                    <PlaneTakeoff className="h-5 w-5 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wide">Data da saída de {formatTravelPoint(tour.departure_city, tour.departure_airport)}</span>
                  </div>
                  <strong className="mt-2 block text-base text-[#263238]">{nextDeparture ? formatDate(nextDeparture.start_date) : 'A confirmar'}</strong>
                </div>
                <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
                  <div className="flex items-center gap-2 text-[#B45309]">
                    <PlaneLanding className="h-5 w-5 shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wide">Data de retorno de {formatTravelPoint(tour.return_city, tour.return_airport)}</span>
                  </div>
                  <strong className="mt-2 block text-base text-[#263238]">{nextDeparture ? formatDate(nextDeparture.end_date) : 'A confirmar'}</strong>
                </div>
              </div>
            )}
            <p className="text-sm text-[#546E7A] leading-relaxed">{tour.description}</p>
          </section>

          <section id="destaques" className="scroll-mt-40 bg-[#082F5B] text-white rounded-3xl p-8 sm:p-10 shadow-premium">
            <h2 className="text-2xl font-bold mb-7 flex items-center gap-2"><Sparkles className="w-6 h-6 text-[#F59E0B]" /> Destaques da Viagem</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div key={`${item}-${index}`} className="rounded-2xl bg-white/10 border border-white/10 p-4 flex gap-3 items-start">
                  <span className="w-7 h-7 rounded-full bg-[#F59E0B] text-[#263238] text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                  <p className="text-sm leading-relaxed text-blue-50">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {tour.itinerary?.length > 0 && (
            <section id="roteiro" className="scroll-mt-40 bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-gray-100">
              <h2 className="text-2xl font-bold text-[#263238] mb-8 flex items-center gap-2"><Calendar className="w-6 h-6 text-[#0B4EA2]" /> Roteiro Detalhado Dia a Dia</h2>
              <div className="relative border-l-2 border-[#0B4EA2]/20 ml-4 pl-8 space-y-10">
                {tour.itinerary.map((day) => (
                  <div key={day.day} className="relative">
                    <div className="absolute -left-12 top-0.5 w-8 h-8 rounded-full bg-[#0B4EA2] text-white flex items-center justify-center font-bold text-xs shadow">{day.day}</div>
                    <h3 className="font-bold text-base sm:text-lg text-[#263238] mb-2">Dia {day.day}: {day.title}</h3>
                    <p className="text-xs sm:text-sm text-[#546E7A] leading-relaxed mb-3">{day.description}</p>
                    {day.meals && <span className="text-[11px] font-semibold text-[#0B4EA2] bg-[#0B4EA2]/10 px-3 py-1 rounded-lg inline-block">Refeições: {day.meals}</span>}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="inclui" className="scroll-mt-40 bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="font-bold text-lg text-[#263238] mb-5 flex items-center gap-2"><Check className="w-5 h-5 text-emerald-600" /> O Que Está Incluso</h2>
              <ul className="space-y-3">
                {tour.inclusions.map((item, index) => <li key={index} className="text-xs text-[#546E7A] flex gap-2.5 items-start"><Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" /><span>{item}</span></li>)}
              </ul>
            </div>
            <div>
              <h2 className="font-bold text-lg text-[#263238] mb-5 flex items-center gap-2"><X className="w-5 h-5 text-red-500" /> O Que Não Está Incluso</h2>
              <ul className="space-y-3">
                {tour.exclusions.map((item, index) => <li key={index} className="text-xs text-[#546E7A] flex gap-2.5 items-start"><X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" /><span>{item}</span></li>)}
              </ul>
            </div>
          </section>

          <section id="valores" className="scroll-mt-40 bg-white rounded-3xl p-6 sm:p-10 shadow-premium border border-gray-100">
            <span className="text-[#F59E0B] font-bold text-[11px] uppercase tracking-widest">Pagamento em condições flexíveis</span>
            <h2 className="text-2xl font-bold text-[#263238] mt-2">Investimento por Pessoa</h2>
            <p className="text-xs text-[#546E7A] mt-2">Parte terrestre. Valores em dólares americanos (USD).</p>

            {tour.land_prices?.length ? (
              <>
                <div className="hidden md:block overflow-x-auto mt-7 rounded-2xl border border-gray-200">
                  <table className="w-full min-w-[720px] text-left">
                    <thead className="bg-[#F59E0B] text-[#263238] text-xs">
                      <tr><th className="p-4">Por pessoa em</th><th className="p-4">Parcelado normal (Entrada + Cartão)</th><th className="p-4">Parcelado com desconto (Link em USD)</th></tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {tour.land_prices.map((price) => (
                        <tr key={price.id} className="align-top text-xs text-[#546E7A]">
                          <th className="p-4 text-[#263238]">{price.room_type_label}</th>
                          <td className="p-4 leading-relaxed">
                            {price.consultation_only ? <strong>Consulte-nos</strong> : <><strong className="text-[#263238]">Total: {formatUsd(price.standard_total_usd)}</strong><br />Entrada: {formatUsd(price.standard_entry_usd)} via PIX<br />Saldo: {formatUsd(price.standard_balance_usd)} em {price.standard_installments}x de {formatUsd(price.standard_installment_usd)}</>}
                          </td>
                          <td className="p-4 leading-relaxed">
                            {price.consultation_only ? <strong>Consulte-nos</strong> : <><strong className="text-emerald-700">Total com desconto: {formatUsd(price.discount_total_usd)}</strong><br />{price.discount_installments} parcelas de {formatUsd(price.discount_installment_usd)} por links seguros em USD</>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="md:hidden space-y-4 mt-7">
                  {tour.land_prices.map((price) => (
                    <article key={price.id} className="rounded-2xl border border-gray-200 overflow-hidden">
                      <h3 className="bg-[#F59E0B] text-[#263238] font-bold px-4 py-3">{price.room_type_label}</h3>
                      <div className="p-4 text-xs text-[#546E7A] space-y-4">
                        {price.consultation_only ? <strong>Consulte-nos a respeito.</strong> : <>
                          <div><strong className="block text-[#263238] mb-1">Entrada + cartão</strong>Total: {formatUsd(price.standard_total_usd)}<br />Entrada: {formatUsd(price.standard_entry_usd)} via PIX<br />Saldo em {price.standard_installments}x de {formatUsd(price.standard_installment_usd)}</div>
                          <div className="bg-emerald-50 rounded-xl p-3"><strong className="block text-emerald-700 mb-1">Com desconto</strong>Total: {formatUsd(price.discount_total_usd)}<br />{price.discount_installments}x de {formatUsd(price.discount_installment_usd)} via links em USD</div>
                        </>}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5 mt-7"><p className="text-xs text-[#546E7A]">Valor inicial por pessoa</p><p className="text-2xl font-bold text-[#0B4EA2] mt-1">{formatUsd(tour.base_price)}</p></div>
            )}

            {tour.payment_notes?.length ? (
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 mt-6">
                <h3 className="font-bold text-sm text-[#263238] flex items-center gap-2"><CreditCard className="w-5 h-5 text-[#F59E0B]" /> Notas de pagamento</h3>
                <ul className="space-y-2 mt-3">{tour.payment_notes.map((note, index) => <li key={index} className="text-xs text-[#546E7A] flex gap-2"><span className="text-[#F59E0B]">•</span>{note}</li>)}</ul>
              </div>
            ) : null}

            {tour.airfares?.length ? (
              <div className="mt-10">
                <h3 className="text-xl font-bold text-[#263238] flex items-center gap-2"><Plane className="w-5 h-5 text-[#0B4EA2]" /> Parte 2: Passagem Aérea Internacional</h3>
                <div className="grid gap-4 mt-5">
                  {tour.airfares.map((airfare) => (
                    <article key={airfare.id} className="rounded-2xl border border-gray-200 p-5 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-5 items-center">
                      <div>
                        {airfare.airline_logo ? <img src={airfare.airline_logo} alt={airfare.airline} className="max-h-10 max-w-[120px] object-contain object-left" /> : <strong className="text-sm">{airfare.airline}</strong>}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#546E7A]">
                        <div><span className="block text-[10px] uppercase font-bold text-gray-400">Trecho</span><strong className="text-[#263238]">{airfare.route}</strong></div>
                        <div><span className="block text-[10px] uppercase font-bold text-gray-400">Valor</span><strong className="text-[#0B4EA2]">{formatUsd(airfare.price_usd)}</strong>{formatBrl(airfare.price_brl) && <span className="block">ou {formatBrl(airfare.price_brl)}</span>}</div>
                        <div><span className="block text-[10px] uppercase font-bold text-gray-400">Parcelas</span><strong className="text-[#263238]">Até {airfare.installments}x sem juros</strong></div>
                      </div>
                      {airfare.notes && <p className="sm:col-start-2 text-[11px] text-gray-500">{airfare.notes}</p>}
                    </article>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          <section id="partidas" className="scroll-mt-40 bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-gray-100">
            <h2 className="text-2xl font-bold text-[#263238] flex items-center gap-2"><Clock3 className="w-6 h-6 text-[#0B4EA2]" /> Próximas Partidas</h2>
            {departures.length ? (
              <div className="grid gap-4 mt-6">
                {departures.map((pkg) => (
                  <article key={pkg.id} className="border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-sm text-[#263238]">{pkg.title}</h3>
                      <p className="text-xs text-[#546E7A] mt-1">{formatDate(pkg.start_date)} até {formatDate(pkg.end_date)} &bull; {pkg.available_spots} vagas</p>
                      {hasFlightRoute && <p className="text-[11px] text-gray-500 mt-2">Saída: {formatTravelPoint(tour.departure_city, tour.departure_airport)} &bull; Retorno: {formatTravelPoint(tour.return_city, tour.return_airport)}</p>}
                    </div>
                    <div className="sm:text-right"><strong className="block text-[#0B4EA2]">{formatUsd(pkg.price_per_person)}</strong><button onClick={() => selectPackage(pkg)} className="bg-[#0B4EA2] text-white text-xs font-bold px-5 py-2.5 rounded-xl mt-2">Reservar esta data</button></div>
                  </article>
                ))}
              </div>
            ) : <div className="bg-gray-50 rounded-2xl p-5 mt-6 text-sm text-[#546E7A]">As datas de saída e retorno serão publicadas assim que forem confirmadas. Consulte nossa equipe para definir a melhor data.</div>}
          </section>

          <section id="condicoes" className="scroll-mt-40 bg-white rounded-3xl p-8 sm:p-10 shadow-premium border border-gray-100">
            <h2 className="text-2xl font-bold text-[#263238] flex items-center gap-2"><CircleDollarSign className="w-6 h-6 text-[#0B4EA2]" /> Condições Gerais</h2>
            <ul className="space-y-4 mt-6">{conditions.map((condition, index) => <li key={index} className="text-sm text-[#546E7A] flex gap-3"><span className="w-6 h-6 rounded-full bg-[#0B4EA2]/10 text-[#0B4EA2] text-xs font-bold flex items-center justify-center shrink-0">{index + 1}</span><span className="leading-relaxed">{condition}</span></li>)}</ul>
          </section>

          <section id="mapa" className="scroll-mt-40 bg-white rounded-3xl p-6 sm:p-10 shadow-premium border border-gray-100">
            <h2 className="text-2xl font-bold text-[#263238] flex items-center gap-2"><MapPin className="w-6 h-6 text-[#0B4EA2]" /> Mapa do Destino</h2>
            <p className="text-xs text-[#546E7A] mt-2 mb-5">Referência geográfica de {tour.city_name}, {tour.country}.</p>
            {showMap ? (
              <iframe src={mapSource} title={`Mapa de ${tour.city_name}`} loading="lazy" className="w-full h-80 rounded-2xl border-0" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button onClick={() => setShowMap(true)} className="w-full h-64 rounded-2xl bg-gradient-to-br from-[#082F5B] to-[#0B4EA2] text-white flex flex-col items-center justify-center gap-3 hover:brightness-110 transition-all">
                <MapPin className="w-10 h-10 text-[#F59E0B]" />
                <span className="font-bold">Carregar mapa interativo</span>
                <span className="text-xs text-blue-100">{tour.city_name}, {tour.country}</span>
              </button>
            )}
          </section>
        </div>

        <aside className="space-y-8">
          <div className="bg-white rounded-3xl p-8 shadow-premium border border-gray-100 sticky top-36 space-y-6">
            <div>
              <span className="text-xs text-gray-400 block mb-1">Preço Inicial por Pessoa</span>
              <div className="flex items-baseline gap-2"><span className="text-4xl font-bold text-[#0B4EA2]">${tour.base_price}</span><span className="text-xs text-gray-500 font-semibold">USD</span></div>
              <p className="text-[11px] text-gray-400 mt-1">Consulte as condições e formas de pagamento.</p>
            </div>
            <div className="border-t border-gray-100 pt-5 space-y-3 text-xs text-[#546E7A]">
              <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#0B4EA2]" /> {tour.duration_days} dias de viagem</p>
              <p className="flex items-center gap-2"><Navigation className="w-4 h-4 text-[#0B4EA2]" /> {tour.city_name}, {tour.country}</p>
              {tour.includes_flight && <p className="flex items-center gap-2"><Plane className="w-4 h-4 text-[#0B4EA2]" /> Passagem internacional incluída</p>}
              {nextDeparture && <p className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#0B4EA2]" /> Próxima saída: {formatDate(nextDeparture.start_date)}</p>}
            </div>
            <div className="border-t border-gray-100 pt-5 space-y-3">
              <Link href="/contact#orcamento" className="w-full bg-[#0B4EA2] hover:bg-[#073B7A] text-white text-xs font-bold py-3.5 rounded-xl block text-center shadow transition-all">Personalizar Meu Roteiro</Link>
              <a href="https://wa.me/5585999948137" target="_blank" rel="noopener noreferrer" className="w-full bg-[#25D366] hover:bg-emerald-600 text-white text-xs font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow transition-all"><MessageCircle className="w-4 h-4" /> Dúvidas no WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
