from django.urls import path
from .views import ShortenURLView, URLStatsView, RedirectView, RecentURLsView

urlpatterns = [
    path('api/shorten/', ShortenURLView.as_view(), name='shorten-url'),
    path('api/recent/', RecentURLsView.as_view(), name='recent-urls'),
    path('api/stats/<str:short_code>/', URLStatsView.as_view(), name='url-stats'),
    path('<str:short_code>/', RedirectView.as_view(), name='redirect'),
]
