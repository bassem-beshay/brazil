from django.db import migrations


OFFICES = (
    {
        'city': 'Sede Brasil (Fortaleza - CE)',
        'country': 'Brasil',
        'address': 'Vendas, atendimento comercial e planejamento de viagens.',
        'phone': '',
        'whatsapp': '+55 85 9904-7787\n+55 85 9994-8137',
        'hours': 'Segunda a Sábado: 09h00 às 18h00',
        'is_headquarters': True,
        'order': 10,
    },
    {
        'city': 'Sede Egito (Cairo - Girasol Egypt Travel)',
        'country': 'Egito',
        'address': (
            'Escritório operacional responsável por executar os roteiros e todos os '
            'serviços em terra no Egito e na Jordânia. Oferece suporte e assistência '
            'completa no destino.'
        ),
        'phone': '',
        'whatsapp': '(inglês) +20 2 3771-5511\n(português) +20 111200-9991',
        'hours': '',
        'is_headquarters': False,
        'order': 20,
    },
    {
        'city': 'Base Luxor',
        'country': 'Egito',
        'address': 'Suporte para cruzeiros e Alto Egito.',
        'phone': '',
        'whatsapp': '(inglês) +20 11 4141-3846',
        'hours': '',
        'is_headquarters': False,
        'order': 30,
    },
    {
        'city': 'Base Aswan',
        'country': 'Egito',
        'address': 'Logística para o Nilo e Abu Simbel.',
        'phone': '',
        'whatsapp': '(inglês) +20 11 5852-6555',
        'hours': '',
        'is_headquarters': False,
        'order': 40,
    },
    {
        'city': 'Base Sharm El Sheikh',
        'country': 'Egito',
        'address': 'Operação de praia, mergulho e Mar Vermelho.',
        'phone': '',
        'whatsapp': '(inglês) +20 11 4141-3846',
        'hours': '',
        'is_headquarters': False,
        'order': 50,
    },
)


def replace_offices(apps, schema_editor):
    Office = apps.get_model('cms', 'Office')
    Office.objects.all().delete()
    for values in OFFICES:
        Office.objects.create(email='', is_active=True, **values)


class Migration(migrations.Migration):

    dependencies = [
        ('cms', '0006_replace_faq_page_review'),
    ]

    operations = [
        migrations.RunPython(replace_offices, migrations.RunPython.noop),
    ]
