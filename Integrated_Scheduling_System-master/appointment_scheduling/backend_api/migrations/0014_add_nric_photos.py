# Generated manually for NRIC photo uploads

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('backend_api', '0013_add_application_source'),
    ]

    operations = [
        migrations.AddField(
            model_name='technicianhiringapplication',
            name='nricPhotoFront',
            field=models.ImageField(blank=True, help_text='NRIC front photo', null=True, upload_to='nric_photos/'),
        ),
        migrations.AddField(
            model_name='technicianhiringapplication',
            name='nricPhotoBack',
            field=models.ImageField(blank=True, help_text='NRIC back photo', null=True, upload_to='nric_photos/'),
        ),
    ]
