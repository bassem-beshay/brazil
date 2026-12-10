from datetime import date
from importlib import import_module
from pathlib import Path

from django.test import SimpleTestCase, TestCase

from apps.cms.site_content import build_site_content
from apps.destinations.models import City, Country

from .models import (
    Category,
    Tour,
    TourAirfare,
    TourDepartureDate,
    TourLandPrice,
    TourPackage,
)
from .serializers import TourSerializer


class TourGroupAndPricingTests(TestCase):
    def setUp(self):
        country = Country.objects.create(name='Egito', slug='egito-test', description='Egito')
        city = City.objects.create(country=country, name='Cairo', slug='cairo-test', description='Cairo')
        category = Category.objects.create(name='Pacotes', slug='pacotes-test', icon='plane')
        self.tour = Tour.objects.create(
            category=category,
            city=city,
            name='Pacote de teste',
            slug='pacote-de-teste',
            description='Pacote com aéreo internacional.',
            base_price='2500.00',
            includes_flight=True,
            departure_city='São Paulo',
            departure_airport='Guarulhos',
            return_city='Cairo',
            return_airport='Aeroporto Internacional do Cairo',
            is_vip=True,
            highlights=['Cruzeiro no Nilo'],
            payment_notes=['Pagamento por link em USD.'],
            conditions=['Valores sujeitos à confirmação.'],
            departure_schedule_title='Datas de Início no Egito — Temporada 2027',
            departure_schedule_subtitle='Início da viagem no Egito aos domingos.',
            outside_schedule_fee_usd='178.00',
        )
        TourPackage.objects.create(
            tour=self.tour,
            title='Saída posterior',
            start_date=date(2027, 3, 1),
            end_date=date(2027, 3, 10),
            price_per_person='2700.00',
            available_spots=8,
        )
        TourPackage.objects.create(
            tour=self.tour,
            title='Saída anterior',
            start_date=date(2027, 1, 1),
            end_date=date(2027, 1, 10),
            price_per_person='2600.00',
            available_spots=10,
        )
        TourLandPrice.objects.create(
            tour=self.tour,
            room_type='double',
            standard_total_usd='2594.00',
            discount_total_usd='2485.00',
        )
        TourDepartureDate.objects.create(
            tour=self.tour,
            start_date=date(2027, 4, 4),
            surcharge_percent='15.00',
        )
        TourAirfare.objects.create(
            tour=self.tour,
            airline='Qatar Airways',
            airline_logo='/tour-assets/qatar.png',
            route='Guarulhos / Cairo',
            price_usd='1398.69',
            installments=5,
        )

    def test_site_content_exposes_dynamic_pricing_and_orders_departures(self):
        content = build_site_content()
        tour = next(item for item in content['MOCK_TOURS'] if item['slug'] == self.tour.slug)

        self.assertTrue(tour['includes_flight'])
        self.assertTrue(tour['is_vip'])
        self.assertEqual(tour['departure_airport'], 'Guarulhos')
        self.assertEqual(tour['return_city'], 'Cairo')
        self.assertEqual(tour['packages'][0]['title'], 'Saída anterior')
        self.assertEqual(tour['land_prices'][0]['discount_total_usd'], '2485.00')
        self.assertEqual(tour['airfares'][0]['airline_logo'], '/tour-assets/qatar.png')
        self.assertEqual(tour['departure_dates'][0]['start_date'], '2027-04-04')
        self.assertEqual(tour['departure_dates'][0]['surcharge_percent'], '15.00')
        self.assertEqual(tour['outside_schedule_fee_usd'], '178.00')

    def test_detail_serializer_includes_group_and_price_fields(self):
        data = TourSerializer(self.tour).data

        self.assertTrue(data['includes_flight'])
        self.assertTrue(data['is_vip'])
        self.assertEqual(data['departure_city'], 'São Paulo')
        self.assertEqual(data['return_airport'], 'Aeroporto Internacional do Cairo')
        self.assertEqual(len(data['land_prices']), 1)
        self.assertEqual(len(data['airfares']), 1)
        self.assertEqual(data['departure_dates'][0]['start_date'], '2027-04-04')
        self.assertEqual(data['outside_schedule_fee_usd'], '178.00')


class TourReviewPartsThreeToFiveManifestTests(SimpleTestCase):
    def setUp(self):
        self.review = import_module(
            'apps.tours.migrations.0009_apply_tour_reviews_parts_3_5'
        )

    def test_review_manifest_is_complete_and_disjoint(self):
        update_slugs = set(self.review.TOUR_UPDATES)

        self.assertEqual(len(update_slugs), 15)
        self.assertEqual(len(self.review.DELETE_SLUGS), 2)
        self.assertFalse(update_slugs & self.review.DELETE_SLUGS)
        self.assertEqual(
            self.review.DELETE_SLUGS,
            {
                'o-melhor-do-egito-classico',
                'viagem-ao-egito-e-libano-por-14-dias',
            },
        )

    def test_every_supplied_review_image_is_bundled(self):
        project_root = Path(__file__).resolve().parents[3]
        image_paths = [
            values['image']
            for values in self.review.TOUR_UPDATES.values()
            if values.get('image')
        ]

        self.assertEqual(len(image_paths), 14)
        for image_path in image_paths:
            self.assertTrue(image_path.startswith('/tour-assets/'))
            self.assertTrue(
                (project_root / 'frontend' / 'public' / image_path.lstrip('/')).is_file(),
                image_path,
            )

    def test_missing_values_are_not_guessed(self):
        monte_sinai = self.review.TOUR_UPDATES['viagem-egito-incrivel-monte-sinai']
        natal = self.review.TOUR_UPDATES['viagem-natal-e-reveillon-ao-egito']

        self.assertNotIn('base_price', monte_sinai)
        self.assertNotIn('base_price', natal)
        self.assertNotIn('image', natal)
        self.assertFalse(natal['includes_flight'])
