from django.contrib import admin
from django.urls import path, include
from .router.api import api_urls

urlpatterns = [
    path('admin/', admin.site.urls),
    path(
        "api/",
        include(
            (api_urls, "myproject.router.api.api_urls"),
            namespace="api"
        ),
    ),
]
