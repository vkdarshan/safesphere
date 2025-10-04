# This is the correct code for core/urls.py

from django.urls import path
from .views import PostListCreateView, CommentCreateView

urlpatterns = [
    path('posts/', PostListCreateView.as_view(), name='post-list-create'),
    path('posts/<int:post_id>/comments/', CommentCreateView.as_view(), name='comment-create'),
]