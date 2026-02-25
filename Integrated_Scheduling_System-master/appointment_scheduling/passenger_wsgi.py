import sys
import os

# Add the project directory to the Python path
INTERP = os.path.join(os.environ['HOME'], 'virtualenv', 'airserve', 'bin', 'python3')
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)

sys.path.insert(0, os.path.join(os.environ['HOME'], 'airserve'))

os.environ['DJANGO_SETTINGS_MODULE'] = 'appointment_scheduling.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
