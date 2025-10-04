# core/views.py
# This is the final version with clear action responses.

from django.contrib.auth.models import User
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from .models import Post, Comment
from .serializers import PostSerializer, CommentSerializer
from .moderation_logic import get_toxicity_analysis_bert



# Thresholds for your requested logic
MODERATE_TOXICITY_THRESHOLD = 0.70 # Above this, we HIDE the comment.
SEVERE_TOXICITY_THRESHOLD = 0.90   # Above this, we BLOCK the comment.

class PostListCreateView(generics.ListCreateAPIView):
    queryset = Post.objects.all().order_by('-created_at')
    serializer_class = PostSerializer
    permission_classes = [AllowAny]
    def perform_create(self, serializer):
        serializer.save(author=User.objects.first())

class CommentCreateView(generics.CreateAPIView):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        post_id = self.kwargs.get('post_id')
        content = request.data.get('content')
        author = User.objects.first()
        
        try:
            post = Post.objects.get(pk=post_id)
        except Post.DoesNotExist:
            return Response({"error": "Post not found."}, status=status.HTTP_404_NOT_FOUND)

        toxicity_score = get_toxicity_analysis_bert(content, HF_API_TOKEN)
        
        response_data = {
            "toxicity_score": toxicity_score,
            "toxicity_percentage": f"{toxicity_score * 100:.1f}%",
        }

        # Case 1: SEVERELY toxic -> BLOCK
        if toxicity_score >= SEVERE_TOXICITY_THRESHOLD:
            print(f"ACTION: BLOCKING comment. Score: {response_data['toxicity_percentage']}")
            response_data["message"] = "Comment blocked due to severe toxicity."
            response_data["action_taken"] = "BLOCKED"
            return Response(response_data, status=status.HTTP_400_BAD_REQUEST)

        # Case 2: MODERATELY toxic -> HIDE
        elif toxicity_score >= MODERATE_TOXICITY_THRESHOLD:
            print(f"ACTION: HIDING comment. Score: {response_data['toxicity_percentage']}")
            comment = Comment.objects.create(post=post, author=author, content=content, toxicity_score=toxicity_score, is_visible=False)
            response_data["message"] = "Comment posted, but it has been hidden for review."
            response_data["action_taken"] = "HIDDEN"
            response_data["comment"] = self.get_serializer(comment).data
            return Response(response_data, status=status.HTTP_201_CREATED)

        # Case 3: NOT toxic -> ALLOW
        else:
            print(f"ACTION: ALLOWING comment. Score: {response_data['toxicity_percentage']}")
            comment = Comment.objects.create(post=post, author=author, content=content, toxicity_score=toxicity_score, is_visible=True)
            response_data["message"] = "Comment posted successfully!"
            response_data["action_taken"] = "ALLOWED"
            response_data["comment"] = self.get_serializer(comment).data
            return Response(response_data, status=status.HTTP_201_CREATED)