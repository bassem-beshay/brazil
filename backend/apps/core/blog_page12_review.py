from __future__ import annotations


PAGE_12_DELETE_SLUGS = frozenset({
    'a-bela-cape-cod',
    'a-cosmopolita-tel-aviv',
    'alguns-hoteis-em-hurghada',
    'aventura-no-nordeste-da-india',
    'brasileiros-ja-podem-viajar-sem-visto-para-os-emirados-arabes-unidos',
    'casamento-dos-sonhos-em-calabria',
    'casamento-em-las-vegas',
    'conheca-asia',
    'conheca-e-saiba-o-que-fazer-em-chade',
    'conheca-o-novo-egito-contemporaneo',
    'costa-da-apulia',
    'destinos-economicos-para-viajar',
    'destinos-para-viagens-de-luxo',
    'destinos-para-visitar-em-outubro',
    'destinos-que-precisam-de-visto-para-brasileiros',
    'destinos-sagrados-pelo-mundo',
    'dicas-para-esquiar-no-libano',
    'dicas-para-viajar',
    'diversao-da-sua-familia-em-orlando',
    'feriados-prolongados-em-2019',
    'final-de-semana-em-las-vegas',
    'grand-canyon-de-phoenix',
    'hotel-iglu-polo-norte',
    'hoteis-de-sharm-el-sheikh-em-nossos-roteiros',
    'jukkasjarvi-na-suecia',
    'lugares-para-conhecer-em-israel',
    'lugares-que-inspiraram-cenarios-de-filmes-infantis',
    'melhores-destinos-para-visitar',
    'melhores-museus-do-mundo',
    'melhores-praias-do-mundo',
    'melhores-praias-para-suas-ferias',
    'melhores-trajetos-para-percorrer-libia',
    'merece-melhores-hoteis-no-cairo',
    'montanhas-rochosas',
    'paraiso-na-africa',
    'praia-navagio-beach',
    'quais-paises-exigem-vacina-da-febre-amarela',
    'restaurante-o-gaggan',
    'rio-zambeze',
    'roteiro-por-nova-deli-n',
    'um-final-de-semana-em-berlim',
    'vale-a-pena-conhecer-a-italia-de-carro',
    'whistler-no-canada',
})


def _gallery(slug: str, count: int, *, credit: str = '', source_url: str = '') -> list[dict[str, str]]:
    names = ['main.webp', *(f'gallery-{index:02d}.webp' for index in range(1, count))]
    return [
        {
            'url': f'/blog-sources/{slug}/{name}',
            'credit': credit,
            'source_url': source_url,
        }
        for name in names
    ]


NORWAY_SOURCE_URL = 'https://commons.wikimedia.org/wiki/File:Fjord_at_Norway.JPG'


PAGE_12_IMAGE_DIRECTIVES = {
    'kruger-park': {
        'main_image': '/blog-sources/kruger-park/main.webp',
    },
    'cancun': {
        'main_image': '/blog-sources/cancun/main.webp',
    },
    'noruega': {
        'main_image': '/blog-sources/noruega/main.webp',
        'credit': 'PrevinNK / Wikimedia Commons (Public domain)',
        'source_url': NORWAY_SOURCE_URL,
    },
    'sahl-hasheesh': {
        'main_image': '/blog-sources/sahl-hasheesh/main.webp',
    },
    'tailandia': {
        'main_image': '/blog-sources/tailandia/main.webp',
        'gallery': _gallery('tailandia', 11, credit='Emad Khalifa'),
        'credit': 'Emad Khalifa',
    },
}
