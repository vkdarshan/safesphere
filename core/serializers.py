from rest_framework import serializers
from .models import Post, Comment
from django.contrib.auth.models import User

# This serializer is for the User model, so we can show usernames.
# --- NO CHANGES HERE ---
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username']

# This serializer translates Comments into JSON.
# --- NO CHANGES HERE ---
class CommentSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    class Meta:
        model = Comment
        fields = ['id', 'author', 'content', 'created_at']

# This serializer translates Posts into JSON.
# It now includes the new media_url and media_type fields.
class PostSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    comments = serializers.SerializerMethodField()

    class Meta:
        model = Post
        # --- THIS IS THE UPDATED PART ---
        # We replace 'image_url' with the new flexible media fields.
        fields = [
            'id',
            'author',
            'content',
            'media_url',
            'media_type',
            'created_at',
            'comments'
        ]

    def get_comments(self, obj):
        # Filter for visible comments and order them by creation time
        visible_comments = obj.comments.filter(is_visible=True).order_by('created_at')
        # Use the CommentSerializer to translate the list of comments
        return CommentSerializer(visible_comments, many=True).data