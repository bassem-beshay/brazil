import type { TourPackage } from '@/lib/mockData';

export const TOUR_GROUPS = [
  {
    slug: 'com-aereo',
    title: 'Pacotes com Aéreo',
    shortDescription: 'Viagens com passagem aérea internacional incluída e saídas organizadas.',
    eyebrow: 'Aéreo incluído',
  },
  {
    slug: 'sem-aereo',
    title: 'Pacotes sem Aéreo',
    shortDescription: 'Programas terrestres para combinar com o voo e a data que você preferir.',
    eyebrow: 'Parte terrestre',
  },
  {
    slug: 'multidestinos',
    title: 'Viagens Multidestinos',
    shortDescription: 'Roteiros que conectam dois ou mais países em uma única jornada.',
    eyebrow: 'Mais de um destino',
  },
  {
    slug: 'destino-unico',
    title: 'Viagens de Destino Único',
    shortDescription: 'Experiências completas concentradas em um país e sua cultura.',
    eyebrow: 'Um país por vez',
  },
  {
    slug: 'vip',
    title: 'Viagens VIP',
    shortDescription: 'Programas premium, exclusivos e com serviços de categoria superior.',
    eyebrow: 'Experiência premium',
  },
] as const;

export type TourGroupSlug = (typeof TOUR_GROUPS)[number]['slug'];

export function getTourGroup(slug: string) {
  return TOUR_GROUPS.find((group) => group.slug === slug);
}

export function getNextDeparture(tour: TourPackage) {
  return (tour.packages || [])
    .filter((item) => item.status === 'active' && item.start_date)
    .map((item) => item.start_date)
    .sort()[0] || null;
}

export function sortToursChronologically(tours: TourPackage[]) {
  return [...tours].sort((left, right) => {
    const leftDate = getNextDeparture(left);
    const rightDate = getNextDeparture(right);
    if (leftDate && rightDate) return leftDate.localeCompare(rightDate);
    if (leftDate) return -1;
    if (rightDate) return 1;
    return left.name.localeCompare(right.name, 'pt-BR');
  });
}

export function filterToursByGroup(tours: TourPackage[], group: TourGroupSlug) {
  const filtered = tours.filter((tour) => {
    if (group === 'com-aereo') return Boolean(tour.includes_flight);
    if (group === 'sem-aereo') return !tour.includes_flight;
    if (group === 'multidestinos') return Boolean(tour.is_multi_destination);
    if (group === 'destino-unico') return !tour.is_multi_destination;
    if (group === 'vip') return Boolean(tour.is_vip);
    return false;
  });
  return sortToursChronologically(filtered);
}
