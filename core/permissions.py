# in core/permissions.py
from rest_framework import permissions

class IsAuthenticatedOrReadOnly(permissions.BasePermission):
    """
    Custom permission to only allow authenticated users to edit it.
    Read-only access is allowed for anyone (including anonymous users).
    """

    def has_permission(self, request, view):
        # Allow GET, HEAD or OPTIONS requests (read-only) for anyone.
        if request.method in permissions.SAFE_METHODS:
            return True

        # Write permissions are only allowed to the authenticated user.
        return request.user and request.user.is_authenticated