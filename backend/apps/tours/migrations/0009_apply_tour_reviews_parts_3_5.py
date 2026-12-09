from django.db import migrations


TOUR_UPDATES = {
    'egito-encantador-abu-simbel-e-dandara': {
        'base_price': '3977.00',
        'includes_flight': True,
        'image': '/tour-assets/review3-egito-encantador-abu-simbel-dandara.jpg',
    },
    'egito-panoramico-e-jordania-magnifica': {
        'name': 'Maravilha do Egito e Jordânia Pacote 17 Dias',
        'base_price': '3447.00',
        'is_multi_destination': True,
        'image': '/tour-assets/review4-egito-jordania-17-dias.jpg',
    },
    'maravilhas-da-jordania': {
        'name': 'Pacote Jordânia Clássica 7 Dias',
        'base_price': '1593.00',
        'image': '/tour-assets/review4-jordania-classica-7-dias.jpg',
    },
    'maravilhas-da-jordania-com-dubai': {
        'base_price': '2697.00',
        'is_multi_destination': True,
        'image': '/tour-assets/review4-jordania-dubai-15-dias.jpg',
    },
    'marrocos-tour-classico': {
        'base_price': '1497.00',
        'includes_flight': False,
        'image': '/tour-assets/review4-marrocos-classico-8-dias.jpg',
    },
    'o-deslumbrante-mar-vermelho': {
        'name': 'Egito Monumental e Mar Vermelho 14 Dias',
        'base_price': '2477.00',
        'includes_flight': False,
        'image': '/tour-assets/review4-egito-mar-vermelho-14-dias.jpg',
    },
    'o-melhor-do-antigo-egito-por-11-dias': {
        'name': 'Egito Milenar com Cruzeiro no Nilo 11 Dias',
        'base_price': '3987.00',
        'includes_flight': True,
        'image': '/tour-assets/review4-egito-milenar-cruzeiro-11-dias.jpg',
    },
    'o-melhor-do-egito-e-marrocos-15-dias': {
        'base_price': '3789.00',
        'includes_flight': False,
        'is_multi_destination': True,
        'image': '/tour-assets/review4-egito-marrocos-15-dias.jpg',
    },
    'o-melhor-do-egito-e-turquia': {
        'name': 'Egito Clássico com Istambul em 12 Dias',
        'base_price': '2437.00',
        'includes_flight': False,
        'is_multi_destination': True,
        'image': '/tour-assets/review4-egito-istambul-12-dias.jpg',
    },
    'semana-santa-no-egito': {
        'base_price': '3979.00',
        'includes_flight': True,
        'image': '/tour-assets/review4-semana-santa-egito-12-dias.jpg',
    },
    'viagem-ao-oasis-siwa-cairo-alexandria': {
        'name': 'Caminho de Alexandre o Grande, no Egito 11 Dias',
        'base_price': '1887.00',
        'image': '/tour-assets/review5-alexandre-grande-egito-11-dias.jpg',
    },
    'viagem-egito-incrivel-monte-sinai': {
        # The supplied document leaves the requested replacement price blank.
        'image': '/tour-assets/review5-egito-monte-sinai-14-dias.jpg',
    },
    'viagem-natal-e-reveillon-ao-egito': {
        # The supplied document leaves both the replacement price and image blank.
        'includes_flight': False,
    },
    'viagem-ao-egito-no-reveillon': {
        'base_price': '2886.00',
        'includes_flight': False,
        'image': '/tour-assets/review5-egito-reveillon-14-dias.jpg',
    },
    # The final item in Review 5 repeats the previous title and URL, but it is
    # the next tour in the imported sequence and its image is Carnaval themed.
    'carnaval-no-grandioso-antigo-egito': {
        'base_price': '3187.00',
        'includes_flight': False,
        'image': '/tour-assets/review5-carnaval-egito-12-dias.jpg',
    },
}

DELETE_SLUGS = {
    'o-melhor-do-egito-classico',
    'viagem-ao-egito-e-libano-por-14-dias',
}


def apply_tour_reviews(apps, schema_editor):
    Tour = apps.get_model('tours', 'Tour')
    TourImage = apps.get_model('tours', 'TourImage')

    Tour.objects.filter(slug__in=DELETE_SLUGS).delete()

    for slug, values in TOUR_UPDATES.items():
        tour = Tour.objects.filter(slug=slug).first()
        if not tour:
            continue

        image = values.get('image')
        update_fields = []
        for field, value in values.items():
            if field == 'image':
                continue
            setattr(tour, field, value)
            update_fields.append(field)
        if update_fields:
            tour.save(update_fields=update_fields)

        if image:
            primary = TourImage.objects.filter(tour=tour, is_primary=True).first()
            if primary:
                primary.image = image
                primary.save(update_fields=['image'])
            else:
                TourImage.objects.create(tour=tour, image=image, is_primary=True)


class Migration(migrations.Migration):

    dependencies = [
        ('tours', '0008_tour_flight_route_and_mar_vermelho_review'),
    ]

    operations = [
        migrations.RunPython(apply_tour_reviews, migrations.RunPython.noop),
    ]
