import requests
from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from core.models import Post

# --- CONFIGURATION ---
# Your NewsAPI key is already here.
API_KEY = "807291bbf13d4b7fa1f230ff925f990a"
URL = f'https://newsapi.org/v2/top-headlines?country=us&category=technology&apiKey={API_KEY}'

class Command(BaseCommand):
    help = 'Fetches tech news from NewsAPI and saves them as posts with media URLs'

    def handle(self, *args, **options):
        self.stdout.write("Fetching news from NewsAPI...")
        
        author = User.objects.first()
        if not author:
            self.stdout.write(self.style.ERROR("No users found. Please create a superuser first."))
            return

        try:
            response = requests.get(URL)
            response.raise_for_status()
            data = response.json()
            
            articles = data.get('articles', [])
            if not articles:
                self.stdout.write(self.style.WARNING("No articles found in the API response."))
                return

            for article in articles:
                title = article.get('title')
                source = article.get('source', {}).get('name')
                
                # --- THIS IS THE UPDATED PART ---
                # Get the image URL from the API response
                media_url = article.get('urlToImage') 
                
                # Skip this article if it doesn't have a title, source, or image
                if not title or not source or not media_url:
                    continue

                # The post content is now the "caption"
                post_content = f"{title} (Source: {source})"

                # Use get_or_create to avoid duplicate posts
                post, created = Post.objects.get_or_create(
                    content=post_content, # We check for duplicates based on content
                    defaults={
                        'author': author,
                        'media_url': media_url,    # Save the image URL
                        'media_type': 'IMAGE'      # Set the type to IMAGE
                    }
                )

                if created:
                    self.stdout.write(self.style.SUCCESS(f'Successfully imported post: "{title}"'))
                else:
                    self.stdout.write(self.style.NOTICE(f'Post already exists: "{title}"'))

        except requests.exceptions.RequestException as e:
            self.stdout.write(self.style.ERROR(f"Error fetching from NewsAPI: {e}"))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f"An unexpected error occurred: {e}"))