from datetime import date

from django.test import TestCase

from apps.cms.site_content import build_site_content
from apps.destinations.models import City, Country

from .models import Category, Tour, TourAirfare, TourLandPrice, TourPackage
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

    def test_detail_serializer_includes_group_and_price_fields(self):
        data = TourSerializer(self.tour).data

        self.assertTrue(data['includes_flight'])
        self.assertTrue(data['is_vip'])
        self.assertEqual(data['departure_city'], 'São Paulo')
        self.assertEqual(data['return_airport'], 'Aeroporto Internacional do Cairo')
        self.assertEqual(len(data['land_prices']), 1)
        self.assertEqual(len(data['airfares']), 1)
