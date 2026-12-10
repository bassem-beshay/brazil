from datetime import date

from django.db import migrations, models
import django.db.models.deletion


TARGET_SLUG = 'egito-classico-e-cruzeiro-no-nilo'

DEPARTURE_DATES = (
    (date(2027, 1, 10), 0),
    (date(2027, 1, 17), 0),
    (date(2027, 2, 7), 0),
    (date(2027, 2, 14), 0),
    (date(2027, 3, 7), 0),
    (date(2027, 3, 14), 0),
    (date(2027, 4, 4), 15),
    (date(2027, 4, 18), 0),
    (date(2027, 5, 2), 0),
    (date(2027, 5, 16), 0),
    (date(2027, 6, 6), 0),
    (date(2027, 6, 20), 0),
    (date(2027, 7, 4), 0),
    (date(2027, 7, 18), 0),
    (date(2027, 8, 1), 0),
    (date(2027, 8, 15), 0),
    (date(2027, 9, 5), 0),
    (date(2027, 9, 19), 0),
)


def apply_review(apps, schema_editor):
    Tour = apps.get_model('tours', 'Tour')
    TourDepartureDate = apps.get_model('tours', 'TourDepartureDate')
    TourLandPrice = apps.get_model('tours', 'TourLandPrice')

    earth_tours = Tour.objects.filter(
        includes_flight=False,
        city__country__name__icontains='egito',
    )
    for tour in earth_tours:
        tour.departure_schedule_title = 'Datas de Início no Egito — Temporada 2027'
        tour.departure_schedule_subtitle = (
            'Saída prevista do Brasil aos sábados. '
            'Início da viagem no Egito aos domingos.'
        )
        tour.outside_schedule_fee_usd = '178.00'
        tour.save(update_fields=[
            'departure_schedule_title',
            'departure_schedule_subtitle',
            'outside_schedule_fee_usd',
        ])
        for display_order, (start_date, surcharge_percent) in enumerate(DEPARTURE_DATES, 1):
            TourDepartureDate.objects.update_or_create(
                tour=tour,
                start_date=start_date,
                defaults={
                    'surcharge_percent': surcharge_percent,
                    'is_active': True,
                    'display_order': display_order,
                },
            )

    tour = Tour.objects.filter(slug=TARGET_SLUG).first()
    if not tour:
        return

    tour.payment_notes = [
        'Flexibilidade de Parcelamento (Modo 1): o número de parcelas, em até 5x, pode mudar conforme a proximidade da viagem e as regras do cartão.',
        'Pagamento com Desconto (Modo 2): o pagamento via link em USD, em até 4x sem juros, está sujeito às condições vigentes na data da viagem.',
        'Pagamento à vista: o valor total via PIX pode receber desconto exclusivo de até 5%.',
        'Transação única: o valor total é coordenado por WhatsApp e pago no link enviado pela equipe, à vista ou parcelado conforme a condição vigente.',
    ]
    tour.save(update_fields=['payment_notes'])

    double_price, _ = TourLandPrice.objects.update_or_create(
        tour=tour,
        room_type='double',
        defaults={
            'room_label': 'Quarto duplo (valor por pessoa)',
            'standard_total_usd': '2296.00',
            'standard_entry_usd': '689.00',
            'standard_balance_usd': '1607.00',
            'standard_installments': 5,
            'standard_installment_usd': '321.40',
            'discount_total_usd': '2296.00',
            'discount_installments': 4,
            'discount_installment_usd': '574.00',
            'consultation_only': False,
            'notes': '',
            'display_order': 10,
        },
    )
    TourLandPrice.objects.filter(
        tour=tour,
        room_type='double',
    ).exclude(pk=double_price.pk).delete()

    single_price, _ = TourLandPrice.objects.update_or_create(
        tour=tour,
        room_type='single',
        defaults={
            'room_label': 'Quarto single (valor por pessoa)',
            'standard_total_usd': '3266.00',
            'standard_entry_usd': '980.00',
            'standard_balance_usd': '2286.00',
            'standard_installments': 5,
            'standard_installment_usd': '457.20',
            'discount_total_usd': '3266.00',
            'discount_installments': 4,
            'discount_installment_usd': '817.00',
            'consultation_only': False,
            'notes': '',
            'display_order': 20,
        },
    )
    TourLandPrice.objects.filter(
        tour=tour,
        room_type='single',
    ).exclude(pk=single_price.pk).delete()


def reverse_review(apps, schema_editor):
    Tour = apps.get_model('tours', 'Tour')
    TourDepartureDate = apps.get_model('tours', 'TourDepartureDate')
    TourLandPrice = apps.get_model('tours', 'TourLandPrice')

    TourDepartureDate.objects.all().delete()
    Tour.objects.filter(
        departure_schedule_title='Datas de Início no Egito — Temporada 2027',
    ).update(
        departure_schedule_title='',
        departure_schedule_subtitle='',
        outside_schedule_fee_usd=None,
    )

    tour = Tour.objects.filter(slug=TARGET_SLUG).first()
    if not tour:
        return
    tour.payment_notes = [
        'O número de parcelas no modo entrada mais saldo parcelado em até 5x pode ser modificado conforme a proximidade da viagem.',
        'O pagamento com desconto é realizado por link online seguro em USD.',
        'O valor integral pode ser pago em uma única transação ou facilitado por múltiplos links em datas diferentes.',
        'O total de 5 parcelas de USD 497 corresponde ao valor com desconto de USD 2.485.',
    ]
    tour.save(update_fields=['payment_notes'])
    TourLandPrice.objects.filter(tour=tour).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('tours', '0009_apply_tour_reviews_parts_3_5'),
    ]

    operations = [
        migrations.AddField(
            model_name='tour',
            name='departure_schedule_subtitle',
            field=models.CharField(blank=True, default='', max_length=300),
        ),
        migrations.AddField(
            model_name='tour',
            name='departure_schedule_title',
            field=models.CharField(blank=True, default='', max_length=200),
        ),
        migrations.AddField(
            model_name='tour',
            name='outside_schedule_fee_usd',
            field=models.DecimalField(
                blank=True,
                decimal_places=2,
                help_text='Additional amount per person for departures outside the published dates.',
                max_digits=10,
                null=True,
            ),
        ),
        migrations.CreateModel(
            name='TourDepartureDate',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('start_date', models.DateField()),
                ('surcharge_percent', models.DecimalField(
                    decimal_places=2,
                    default=0,
                    help_text='Optional seasonal surcharge percentage, for example 15 for Semana Santa.',
                    max_digits=5,
                )),
                ('is_active', models.BooleanField(default=True)),
                ('display_order', models.PositiveIntegerField(default=0)),
                ('tour', models.ForeignKey(
                    on_delete=django.db.models.deletion.CASCADE,
                    related_name='departure_dates',
                    to='tours.tour',
                )),
            ],
            options={
                'ordering': ['start_date', 'display_order', 'pk'],
            },
        ),
        migrations.AddConstraint(
            model_name='tourdeparturedate',
            constraint=models.UniqueConstraint(
                fields=('tour', 'start_date'),
                name='unique_tour_departure_start_date',
            ),
        ),
        migrations.RunPython(apply_review, reverse_review),
    ]
