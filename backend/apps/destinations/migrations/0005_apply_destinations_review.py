from django.db import migrations


DESTINATIONS = [
    {
        "slug": "egito",
        "name": "Egito",
        "country": "Egito",
        "region": "egito",
        "tagline": "Cairo, pirâmides, templos e cruzeiros inesquecíveis pelo Rio Nilo.",
        "description": "Descubra a história milenar do Egito com roteiros completos e acompanhamento especializado.",
        "image": "/destination-assets/review-egito.jpg",
        "best_time_to_visit": "Outubro a Abril",
        "ideal_duration": "8 a 14 dias",
        "language": "Árabe / Português com guia",
        "currency": "EGP / USD",
        "highlights": ["Cairo", "Gizé", "Luxor", "Aswan", "Rio Nilo"],
    },
    {
        "slug": "jordania",
        "name": "Jordânia",
        "country": "Jordânia",
        "region": "oriente-medio",
        "tagline": "Amã, Petra, Wadi Rum, Jerash e as águas do Mar Morto.",
        "description": "Roteiros para conhecer os grandes tesouros históricos e naturais da Jordânia.",
        "image": "/destination-assets/review-jordania.jpg",
        "best_time_to_visit": "Março a Maio e Setembro a Novembro",
        "ideal_duration": "7 a 10 dias",
        "language": "Árabe / Português com guia",
        "currency": "JOD / USD",
        "highlights": ["Petra", "Wadi Rum", "Mar Morto", "Jerash", "Amã"],
    },
    {
        "slug": "emirados",
        "name": "Emirados",
        "country": "Emirados Árabes Unidos",
        "region": "oriente-medio",
        "tagline": "Dubai, arquitetura contemporânea, deserto e experiências sofisticadas.",
        "description": "Conheça Dubai em roteiros próprios ou combinados com a Jordânia e outros destinos.",
        "image": "/destination-assets/review-emirados.jpg",
        "best_time_to_visit": "Outubro a Abril",
        "ideal_duration": "4 a 7 dias",
        "language": "Árabe / Inglês / Português com guia",
        "currency": "AED / USD",
        "highlights": ["Dubai", "Burj Khalifa", "Deserto", "Marina"],
    },
    {
        "slug": "turquia",
        "name": "Turquia",
        "country": "Turquia",
        "region": "europa-asia",
        "tagline": "Istambul e os grandes encontros entre Oriente e Ocidente.",
        "description": "A Turquia é um destino de cultura, natureza e artesanato, com pacotes clássicos e milenares. Você pode escolher entre um pacote só para a Turquia ou combinar a Turquia com outro destino, como Egito ou Jordânia, em uma viagem cultural por duas civilizações extraordinárias.",
        "image": "/destination-assets/review-turquia.jpg",
        "best_time_to_visit": "Abril a Junho e Setembro a Outubro",
        "ideal_duration": "6 a 10 dias",
        "language": "Turco / Português ou espanhol com guia",
        "currency": "TRY / EUR",
        "highlights": ["Istambul", "Bósforo", "Mesquitas", "Bazares", "Capadócia", "Konya"],
    },
    {
        "slug": "marrocos",
        "name": "Marrocos",
        "country": "Marrocos",
        "region": "africa",
        "tagline": "Cidades imperiais, mercados, palácios e paisagens inesquecíveis.",
        "description": "Descubra as cidades imperiais, mercados, palácios e paisagens do Marrocos. Você pode escolher entre um pacote só para o Marrocos ou combinar o Marrocos com outro destino, como o Egito, em uma viagem cultural por duas civilizações extraordinárias.",
        "image": "/destination-assets/review-marrocos.jpg",
        "best_time_to_visit": "Março a Maio e Setembro a Novembro",
        "ideal_duration": "8 a 12 dias",
        "language": "Árabe / Francês / Português ou espanhol com guia",
        "currency": "MAD / EUR",
        "highlights": ["Casablanca", "Rabat", "Fez", "Marrakech", "Meknès", "Chefchaouen"],
    },
    {
        "slug": "india",
        "name": "Índia",
        "country": "Índia",
        "region": "asia",
        "tagline": "Templos, palácios e paisagens únicas em uma cultura milenar.",
        "description": "Descubra a história milenar e a diversidade cultural da Índia, em uma viagem inesquecível por templos, castelos e paisagens únicas. Você pode escolher entre um pacote só para a Índia ou combinar a Índia com outro destino, como o Egito ou os Emirados Árabes, em uma viagem cultural por duas civilizações extraordinárias.",
        "image": "/destination-assets/review-india.jpg",
        "best_time_to_visit": "Outubro a Março",
        "ideal_duration": "8 a 14 dias",
        "language": "Hindi / Inglês / Português ou espanhol com guia",
        "currency": "INR / USD",
        "highlights": ["Delhi", "Agra (Taj Mahal)", "Jaipur", "Varanasi", "Bodh Gaya", "Kerala"],
    },
    {
        "slug": "tailandia",
        "name": "Tailândia",
        "country": "Tailândia",
        "region": "asia",
        "tagline": "Templos, praias e cultura vibrante em paisagens tropicais.",
        "description": "Descubra os templos, as praias e a cultura vibrante da Tailândia, em uma viagem inesquecível por paisagens tropicais, cidades históricas e experiências únicas. Você pode escolher entre um pacote só para a Tailândia, combinar a Tailândia com o Egito, combinar a Tailândia com Dubai (Emirados Árabes) ou combinar a Tailândia com o Vietnã, em uma viagem cultural por dois destinos extraordinários.",
        "image": "/destination-assets/review-tailandia.jpg",
        "best_time_to_visit": "Novembro a Março",
        "ideal_duration": "8 a 14 dias",
        "language": "Tailandês / Inglês / Português ou espanhol com guia",
        "currency": "THB / USD",
        "highlights": ["Bangkok", "Phuket", "Krabi", "Chiang Mai", "Ilhas Koh", "Ilhas Phi Phi"],
    },
    {
        "slug": "vietna",
        "name": "Vietnã",
        "country": "Vietnã",
        "region": "asia",
        "tagline": "Baías, cidades históricas, cultura e praias tropicais.",
        "description": "Descubra as paisagens naturais, a história e a cultura encantadora do Vietnã, em uma viagem inesquecível por baías, cidades históricas e praias tropicais. Você pode escolher entre um pacote só para o Vietnã, combinar o Vietnã com a Tailândia, combinar o Vietnã com Dubai (Emirados Árabes) ou combinar o Vietnã com o Egito, em uma viagem cultural por dois destinos extraordinários.",
        "image": "/destination-assets/review-vietna.jpg",
        "best_time_to_visit": "Outubro a Abril",
        "ideal_duration": "8 a 14 dias",
        "language": "Vietnamita / Inglês / Português ou espanhol com guia",
        "currency": "VND / USD",
        "highlights": ["Hanói", "Baía de Ha Long", "Hoi An", "Hue", "Ho Chi Minh (Saigon)", "Delta do Mekong"],
    },
    {
        "slug": "oma",
        "name": "Omã",
        "country": "Omã",
        "region": "oriente-medio",
        "tagline": "Desertos, montanhas, fiordes e cidades históricas.",
        "description": "Descubra a natureza, a tradição e a tranquilidade de Omã, em uma viagem inesquecível por desertos, montanhas, fiordes e cidades históricas. Você pode escolher entre um pacote só para Omã, combinar Omã com os Emirados Árabes ou combinar Omã com o Egito, em uma viagem cultural por duas civilizações extraordinárias.",
        "image": "/destination-assets/review-oma.jpg",
        "best_time_to_visit": "Outubro a Abril",
        "ideal_duration": "6 a 10 dias",
        "language": "Árabe / Inglês / Português ou espanhol com guia",
        "currency": "OMR / USD",
        "highlights": ["Mascate", "Wahiba Sands", "Musandam", "Nizwa", "Wadi", "Salalah"],
    },
]


def apply_destinations_review(apps, schema_editor):
    Country = apps.get_model("destinations", "Country")
    City = apps.get_model("destinations", "City")
    Destination = apps.get_model("destinations", "Destination")

    wanted_slugs = [item["slug"] for item in DESTINATIONS]
    Destination.objects.exclude(slug__in=wanted_slugs).delete()

    for order, item in enumerate(DESTINATIONS, start=1):
        country, _ = Country.objects.get_or_create(
            slug=item["slug"],
            defaults={"name": item["country"], "description": item["description"]},
        )
        country.name = item["country"]
        country.description = item["description"]
        country.featured = order <= 3
        country.save()

        city, _ = City.objects.get_or_create(
            slug=item["slug"],
            defaults={
                "country": country,
                "name": item["name"],
                "description": item["description"],
            },
        )
        city.country = country
        city.name = item["name"]
        city.description = item["description"]
        city.featured = order <= 3
        city.save()

        defaults = {
            "source_id": item["slug"],
            "display_order": order,
            "city": city,
            "name": item["name"],
            "region": item["region"],
            "tagline": item["tagline"],
            "description": item["description"],
            "main_image": item["image"],
            "gallery": [item["image"]],
            "best_time_to_visit": item["best_time_to_visit"],
            "ideal_duration": item["ideal_duration"],
            "language": item["language"],
            "currency": item["currency"],
            "highlights": item["highlights"],
            "featured": order <= 3,
        }
        destination, _ = Destination.objects.update_or_create(slug=item["slug"], defaults=defaults)
        if destination.starting_price is None:
            destination.starting_price = 0
            destination.save(update_fields=["starting_price"])


class Migration(migrations.Migration):
    dependencies = [("destinations", "0004_alter_city_slug_alter_country_slug_and_more")]

    operations = [migrations.RunPython(apply_destinations_review, migrations.RunPython.noop)]
