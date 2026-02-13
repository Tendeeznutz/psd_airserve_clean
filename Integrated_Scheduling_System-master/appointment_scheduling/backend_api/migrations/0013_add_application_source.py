# Generated manually for technician self-apply feature

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('backend_api', '0012_customers_pendingpenaltyfee'),
    ]

    operations = [
        migrations.AddField(
            model_name='technicianhiringapplication',
            name='applicationSource',
            field=models.CharField(
                choices=[('coordinator_invited', 'Coordinator Invited'), ('self_applied', 'Self Applied')],
                default='coordinator_invited',
                help_text='Whether coordinator invited or technician self-applied',
                max_length=30
            ),
        ),
    ]
