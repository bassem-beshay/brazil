from django.test import TestCase

from .models import Destination


class DestinationReviewDataTests(TestCase):
    expected_slugs = [
        'egito',
        'jordania',
        'emirados',
        'turquia',
        'marrocos',
        'india',
        'tailandia',
        'vietna',
        'oma',
    ]

    def test_review_exposes_exactly_nine_destinations_in_requested_order(self):
        destinations = list(Destination.objects.order_by('display_order'))
        self.assertEqual([item.slug for item in destinations], self.expected_slugs)
        self.assertFalse(Destination.objects.filter(slug='libano').exists())

    def test_each_destination_uses_its_review_image(self):
        for destination in Destination.objects.all():
            self.assertEqual(
                str(destination.main_image),
                f'/destination-assets/review-{destination.slug}.jpg',
            )
            self.assertEqual(destination.gallery, [str(destination.main_image)])

    def test_new_destination_content_is_complete(self):
        india = Destination.objects.get(slug='india')
        oma = Destination.objects.get(slug='oma')
        tailandia = Destination.objects.get(slug='tailandia')
        vietna = Destination.objects.get(slug='vietna')

        self.assertIn('Agra (Taj Mahal)', india.highlights)
        self.assertIn('Wahiba Sands', oma.highlights)
        self.assertIn('Ilhas Phi Phi', tailandia.highlights)
        self.assertIn('Delta do Mekong', vietna.highlights)
        self.assertTrue(all(item.description and item.tagline for item in [india, oma, tailandia, vietna]))
