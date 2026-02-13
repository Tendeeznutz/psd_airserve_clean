# Generated manually for rating system

from django.db import migrations, models
import django.db.models.deletion
import uuid


class Migration(migrations.Migration):

    dependencies = [
        ('backend_api', '0014_add_nric_photos'),
    ]

    operations = [
        migrations.AddField(
            model_name='customers',
            name='customerRating',
            field=models.DecimalField(decimal_places=2, default=5.0, help_text='Average rating from technicians (1-5), default 5', max_digits=3),
        ),
        migrations.AddField(
            model_name='customers',
            name='ratingCount',
            field=models.IntegerField(default=0, help_text='Number of ratings received from technicians'),
        ),
        migrations.AddField(
            model_name='technicians',
            name='technicianRating',
            field=models.DecimalField(decimal_places=2, default=5.0, help_text='Average rating from customers (1-5), default 5', max_digits=3),
        ),
        migrations.AddField(
            model_name='technicians',
            name='technicianRatingCount',
            field=models.IntegerField(default=0, help_text='Number of ratings received from customers'),
        ),
        migrations.CreateModel(
            name='AppointmentRating',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False, unique=True)),
                ('ratedBy', models.CharField(choices=[('technician', 'Technician'), ('customer', 'Customer')], max_length=20)),
                ('rating', models.IntegerField(help_text='1-5 stars')),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('appointment', models.ForeignKey(db_column='appointmentId', on_delete=django.db.models.deletion.CASCADE, related_name='ratings', to='backend_api.appointments')),
            ],
            options={
                'db_table': 'backend_api_appointmentrating',
            },
        ),
        migrations.AddConstraint(
            model_name='appointmentrating',
            constraint=models.UniqueConstraint(fields=('appointment', 'ratedBy'), name='unique_rating_per_appointment_direction'),
        ),
    ]
