"use client";

import React, { useState, useEffect, Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, Eye } from 'lucide-react';
import type { TourPackage } from '@/lib/mockData';
import { useSiteContent } from '@/context/SiteContentContext';
import TourCard from '@/components/TourCard';
import TourGroupNav from '@/components/TourGroupNav';
import ResponsiveHeroMedia from '@/components/ResponsiveHeroMedia';
import { sortToursChronologically } from '@/lib/tourGroups';

function TourCatalogContent() {
  const { MOCK_TOURS } = useSiteContent();
  const searchParams = useSearchParams();
  const [tours, setTours] = useState<TourPackage[]>(MOCK_TOURS);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('');
  const [priceMax, setPriceMax] = useState('5000');
  const categories = useMemo(() => [...new Set(MOCK_TOURS.map((tour) => tour.category))], [MOCK_TOURS]);

  const filterTours = () => {
    let result = MOCK_TOURS;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.city_name.toLowerCase().includes(q) ||
        t.country.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    }
    if (category) {
      result = result.filter(t => t.category.toLowerCase().includes(category.toLowerCase()));
    }
    if (priceMax) {
      result = result.filter(t => {
        const num = Number(t.base_price.replace(',', '.'));
        return num === 0 || num <= Number(priceMax);
      });
    }
    setTours(sortToursChronologically(result));
  };

  useEffect(() => {
    filterTours();
  }, [category, priceMax, search, MOCK_TOURS]);

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="relative h-72 bg-[#082F5B] flex items-center justify-center overflow-hidden">
        <ResponsiveHeroMedia
          src={MOCK_TOURS[0]?.primary_image || '/site-assets/2eee2d63670661aa.jpg'}
          backdropClassName="opacity-25"
          imageClassName="opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061D36] via-[#082F5B]/60 to-black/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <span className="text-[#F59E0B] font-bold text-xs uppercase tracking-widest block mb-2">
            Catálogo Completo de Roteiros
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3 font-display">
            Pacotes de Viagem pelo Mundo
          </h1>
          <p className="text-gray-200 text-xs sm:text-sm max-w-xl mx-auto font-light">
            Todos os programas transferidos do site original da Girassol Brasil Viagens e Turismo.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-10" aria-labelledby="tour-groups-title">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-[#F59E0B] font-bold text-[11px] uppercase tracking-widest">Escolha seu estilo de viagem</span>
          <h2 id="tour-groups-title" className="text-2xl sm:text-3xl font-bold text-[#263238] mt-2">Tipos de Pacotes</h2>
          <p className="text-xs sm:text-sm text-[#546E7A] mt-2">Explore páginas dedicadas a cada grupo de roteiro.</p>
        </div>
        <TourGroupNav />
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col lg:flex-row gap-10">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 shrink-0 bg-white rounded-3xl p-6 shadow-premium border border-gray-100 h-fit space-y-6">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
            <SlidersHorizontal className="w-5 h-5 text-[#0B4EA2]" />
            <h3 className="font-bold text-sm text-[#263238]">Filtrar Experiências</h3>
          </div>

          {/* Keyword Search */}
          <div>
            <label className="text-xs font-bold text-[#263238] mb-2 block">Palavras-chave</label>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
              <input
                type="text"
                placeholder="Ex: Nilo, Pirâmides, Rio..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full text-xs bg-transparent outline-none text-[#263238]"
              />
              <Search className="w-4 h-4 text-[#0B4EA2]" />
            </div>
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="text-xs font-bold text-[#263238] mb-2 block">Categoria de Viagem</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs w-full outline-none focus:border-[#0B4EA2] text-[#263238]"
            >
              <option value="">Todas as Categorias</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex justify-between text-xs font-bold text-[#263238] mb-2">
              <span>Orçamento Máximo</span>
              <span className="text-[#0B4EA2]">${priceMax} USD</span>
            </div>
            <input
              type="range"
              min="1000"
              max="5000"
              step="200"
              value={priceMax}
              onChange={e => setPriceMax(e.target.value)}
              className="w-full accent-[#0B4EA2] bg-gray-100"
            />
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => { setSearch(''); setCategory(''); setPriceMax('5000'); }}
            className="w-full text-xs text-gray-500 hover:text-[#0B4EA2] font-semibold py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Limpar Filtros
          </button>
        </aside>

        {/* Results Grid */}
        <div className="flex-1">
          {tours.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 shadow-premium text-center border border-gray-100">
              <Eye className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="font-bold text-[#263238] text-lg mb-2">Nenhum pacote encontrado</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
                Nenhum roteiro correspondeu aos filtros selecionados. Tente ajustar o valor ou buscar outros termos.
              </p>
              <button
                onClick={() => { setSearch(''); setCategory(''); setPriceMax('5000'); }}
                className="bg-[#0B4EA2] text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TourCatalogPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-xs text-gray-500">Carregando catálogo de viagens...</div>}>
      <TourCatalogContent />
    </Suspense>
  );
}
