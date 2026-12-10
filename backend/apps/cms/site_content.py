from __future__ import annotations

from decimal import Decimal

from apps.destinations.models import Destination
from apps.tours.models import Tour

from .models import Blog, FAQ, Office, Page, SiteProfile, TeamMember, Testimonial


def image_name(field) -> str:
    """Return a public URL for both bundled assets and uploaded media files."""
    raw_name = str(getattr(field, 'name', field) or '').strip()
    if not raw_name:
        return ''
    if raw_name.startswith(('http://', 'https://', '//', 'data:', '/')):
        return raw_name
    if raw_name.startswith(('site-assets/', 'girassol-media/', 'blog-sources/')):
        return f'/{raw_name}'
    try:
        return str(field.url)
    except (AttributeError, ValueError):
        return raw_name


def blog_gallery(value) -> list[dict[str, str]]:
    """Normalize legacy string entries to the attributed gallery object format."""
    if not isinstance(value, list):
        return []
    normalized = []
    for image in value:
        if isinstance(image, str):
            image = {'url': image}
        if not isinstance(image, dict):
            continue
        url = str(image.get('url') or '').strip()
        if not url:
            continue
        normalized_image = {
            'url': image_name(url),
            'credit': str(image.get('credit') or '').strip(),
            'source_url': str(image.get('source_url') or '').strip(),
        }
        for optional_key in ('alt', 'caption'):
            optional_value = str(image.get(optional_key) or '').strip()
            if optional_value:
                normalized_image[optional_key] = optional_value
        normalized.append(normalized_image)
    return normalized


def number(value: Decimal | int | float | None) -> float:
    return float(value or 0)


def build_site_content() -> dict:
    destinations = [
        {
            'id': item.source_id or str(item.pk),
            'name': item.name,
            'slug': item.slug,
            'country': item.city.country.name,
            'region': item.region,
            'tagline': item.tagline,
            'description': item.description,
            'cover_image': image_name(item.main_image),
            'gallery': item.gallery,
            'best_time_to_visit': item.best_time_to_visit,
            'ideal_duration': item.ideal_duration,
            'language': item.language,
            'currency': item.currency,
            'highlights': item.highlights,
            'starting_price': number(item.starting_price),
            'featured': item.featured,
        }
        for item in Destination.objects.select_related('city__country').order_by('display_order', 'name')
    ]

    tours = []
    tour_queryset = (
        Tour.objects.filter(is_active=True)
        .select_related('city__country', 'category')
        .prefetch_related('images', 'packages', 'departure_dates', 'land_prices', 'airfares')
        .order_by('display_order', 'name')
    )
    difficulty_labels = {'easy': 'Fácil', 'medium': 'Moderado', 'hard': 'Aventura'}
    for item in tour_queryset:
        images = sorted(item.images.all(), key=lambda image: (not image.is_primary, image.pk))
        gallery = [image_name(image.image) for image in images if image_name(image.image)]
        packages = [
            {
                'id': str(package.pk),
                'title': package.title,
                'start_date': package.start_date.isoformat(),
                'end_date': package.end_date.isoformat(),
                'price_per_person': f'{package.price_per_person:.2f}',
                'available_spots': package.available_spots,
                'status': package.status,
            }
            for package in sorted(item.packages.all(), key=lambda value: (value.start_date, value.pk))
        ]
        departure_dates = [
            {
                'id': str(departure.pk),
                'start_date': departure.start_date.isoformat(),
                'surcharge_percent': f'{departure.surcharge_percent:.2f}',
            }
            for departure in item.departure_dates.all()
            if departure.is_active
        ]
        land_prices = [
            {
                'id': str(price.pk),
                'room_type': price.room_type,
                'room_type_label': price.room_label or price.get_room_type_display(),
                'standard_total_usd': f'{price.standard_total_usd:.2f}' if price.standard_total_usd is not None else None,
                'standard_entry_usd': f'{price.standard_entry_usd:.2f}' if price.standard_entry_usd is not None else None,
                'standard_balance_usd': f'{price.standard_balance_usd:.2f}' if price.standard_balance_usd is not None else None,
                'standard_installments': price.standard_installments,
                'standard_installment_usd': f'{price.standard_installment_usd:.2f}' if price.standard_installment_usd is not None else None,
                'discount_total_usd': f'{price.discount_total_usd:.2f}' if price.discount_total_usd is not None else None,
                'discount_installments': price.discount_installments,
                'discount_installment_usd': f'{price.discount_installment_usd:.2f}' if price.discount_installment_usd is not None else None,
                'consultation_only': price.consultation_only,
                'notes': price.notes,
            }
            for price in item.land_prices.all()
        ]
        airfares = [
            {
                'id': str(airfare.pk),
                'airline': airfare.airline,
                'airline_logo': image_name(airfare.airline_logo),
                'route': airfare.route,
                'price_usd': f'{airfare.price_usd:.2f}' if airfare.price_usd is not None else None,
                'price_brl': f'{airfare.price_brl:.2f}' if airfare.price_brl is not None else None,
                'installments': airfare.installments,
                'quote_date': airfare.quote_date.isoformat() if airfare.quote_date else None,
                'notes': airfare.notes,
            }
            for airfare in item.airfares.all()
        ]
        tours.append({
            'id': item.source_id or str(item.pk),
            'name': item.name,
            'slug': item.slug,
            'city_name': item.city.name,
            'country': item.city.country.name,
            'category': item.category.name if item.category else '',
            'duration_days': item.duration_days,
            'difficulty': difficulty_labels.get(item.difficulty, item.difficulty),
            'base_price': f'{item.base_price:.2f}',
            'primary_image': gallery[0] if gallery else '',
            'gallery': gallery,
            'average_rating': number(item.average_rating),
            'reviews_count': item.reviews_count,
            'description': item.description,
            'highlights': item.highlights,
            'inclusions': item.inclusions,
            'exclusions': item.exclusions,
            'itinerary': item.itinerary,
            'includes_flight': item.includes_flight,
            'departure_city': item.departure_city,
            'departure_airport': item.departure_airport,
            'return_city': item.return_city,
            'return_airport': item.return_airport,
            'featured': item.featured,
            'is_multi_destination': item.is_multi_destination,
            'is_vip': item.is_vip,
            'payment_notes': item.payment_notes,
            'conditions': item.conditions,
            'departure_schedule_title': item.departure_schedule_title,
            'departure_schedule_subtitle': item.departure_schedule_subtitle,
            'outside_schedule_fee_usd': (
                f'{item.outside_schedule_fee_usd:.2f}'
                if item.outside_schedule_fee_usd is not None else None
            ),
            'map_embed_url': item.map_embed_url,
            'packages': packages,
            'departure_dates': departure_dates,
            'land_prices': land_prices,
            'airfares': airfares,
        })

    # Blog content is served by the paginated `/cms/blogs/` API. Keeping the
    # full archive out of this layout payload avoids serializing every article
    # into every page response.
    blogs = []
    blog_count = Blog.objects.count()
    faqs = [
        {'id': item.source_id or str(item.pk), 'category': item.source_category or item.category,
         'question': item.question, 'answer': item.answer}
        for item in FAQ.objects.filter(is_active=True).order_by('order', 'question')
    ]
    reviews = [
        {'id': item.source_id or str(item.pk), 'author': item.author, 'country': item.country,
         'rating': item.rating, 'date': item.date_label, 'title': item.title,
         'comment': item.comment, 'tour_name': item.tour_name}
        for item in Testimonial.objects.filter(is_active=True).order_by('order', '-created_at')
    ]
    offices = [
        {'city': item.city, 'country': item.country, 'address': item.address, 'phone': item.phone,
         'email': item.email, 'whatsapp': item.whatsapp, 'hours': item.hours,
         'is_headquarters': item.is_headquarters}
        for item in Office.objects.filter(is_active=True).order_by('order', 'city')
    ]
    team = [
        {'name': item.name, 'role': item.role, 'bio': item.bio, 'image': image_name(item.image)}
        for item in TeamMember.objects.filter(is_active=True).order_by('order', 'name')
    ]
    pages = [
        {'id': item.source_id or str(item.pk), 'title': item.title, 'slug': item.slug,
         'content': item.content, 'is_active': item.is_active}
        for item in Page.objects.filter(is_active=True).order_by('title')
    ]

    profile = SiteProfile.objects.order_by('pk').first()
    site_meta = {
        'siteurl': profile.siteurl if profile else '',
        'blogname': profile.blogname if profile else '',
        'blogdescription': profile.blogdescription if profile else '',
        'user_count': profile.user_count if profile else 0,
        'post_count': profile.post_count if profile else 0,
        'tour_count': profile.tour_count if profile else len(tours),
        'blog_count': blog_count,
        'page_count': profile.page_count if profile else len(pages),
    }
    return {
        'MOCK_DESTINATIONS': destinations, 'MOCK_TOURS': tours, 'MOCK_BLOG_POSTS': blogs,
        'MOCK_FAQS': faqs, 'MOCK_REVIEWS': reviews, 'MOCK_OFFICES': offices,
        'MOCK_TEAM': team, 'SITE_META': site_meta, 'PAGES': pages,
    }
