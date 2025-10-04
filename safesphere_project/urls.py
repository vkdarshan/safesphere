# This is the correct code for safesphere_project/urls.py

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # This line directs all API traffic to the 'core' app's urls.py
    path('api/', include('core.urls')),
    
    # These lines handle authentication traffic
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),
]