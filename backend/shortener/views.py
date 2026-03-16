from django.shortcuts import redirect, get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.throttling import AnonRateThrottle
from .models import URL
from .serializers import URLSerializer
from .utils import generate_short_code

class ShortenURLView(APIView):
    throttle_classes = [AnonRateThrottle]

    def post(self, request):
        original_url = request.data.get('original_url')
        if not original_url:
            return Response({"error": "original_url is required"}, status=status.HTTP_400_BAD_REQUEST)

        # Basic uniqueness check for short code
        short_code = generate_short_code()
        while URL.objects.filter(short_code=short_code).exists():
            short_code = generate_short_code()

        url_instance = URL.objects.create(
            original_url=original_url,
            short_code=short_code
        )
        serializer = URLSerializer(url_instance)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class URLStatsView(APIView):
    def get(self, request, short_code):
        url_instance = get_object_or_404(URL, short_code=short_code)
        serializer = URLSerializer(url_instance)
        return Response(serializer.data)

class RedirectView(APIView):
    def get(self, request, short_code):
        url_instance = get_object_or_404(URL, short_code=short_code)
        url_instance.click_count += 1
        url_instance.save()
        return redirect(url_instance.original_url)

class RecentURLsView(APIView):
    def get(self, request):
        urls = URL.objects.all()[:10]
        serializer = URLSerializer(urls, many=True)
        return Response(serializer.data)
