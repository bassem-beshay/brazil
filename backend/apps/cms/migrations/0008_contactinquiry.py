from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('cms', '0007_replace_contact_offices'),
    ]

    operations = [
        migrations.CreateModel(
            name='ContactInquiry',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('name', models.CharField(max_length=150)),
                ('email', models.EmailField(max_length=254)),
                ('message', models.TextField()),
                ('status', models.CharField(
                    choices=[
                        ('new', 'New'),
                        ('read', 'Read'),
                        ('replied', 'Replied'),
                        ('spam', 'Spam'),
                    ],
                    default='new',
                    max_length=20,
                )),
                ('ip_address', models.GenericIPAddressField(blank=True, null=True)),
                ('user_agent', models.CharField(blank=True, default='', max_length=500)),
            ],
            options={
                'ordering': ['-created_at'],
            },
        ),
    ]
