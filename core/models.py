from django.db import models
from django.conf import settings
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

# Blueprint for a Post
class Post(models.Model):
    MEDIA_TYPE_CHOICES = [('IMAGE', 'Image'), ('VIDEO', 'Video')]
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    media_url = models.URLField(max_length=500, null=True, blank=True)
    media_type = models.CharField(max_length=5, choices=MEDIA_TYPE_CHOICES, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

# Blueprint for a Comment
class Comment(models.Model):
    post = models.ForeignKey(Post, related_name='comments', on_delete=models.CASCADE)
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_visible = models.BooleanField(default=True)
    toxicity_score = models.FloatField(null=True, blank=True)

# --- THIS IS THE MISSING PART ---
# Blueprint for a User's Profile to track offenses
class UserProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='profile')
    toxic_comment_count = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.user.username}'s Profile"

# This "signal" automatically creates a UserProfile when a new User registers
@receiver(post_save, sender=settings.AUTH_USER_MODEL)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)