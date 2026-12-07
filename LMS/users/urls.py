
from django.urls import path
from . import views

from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path(
        '',
        views.user_list_create,
        name='user-list-create'
    ),

    path(
        'login/',
        views.CustomTokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),
    path(
    'manage/<int:pk>/',
    views.admin_user_detail,
    name='admin-user-detail'
),

    path(
        'token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),
]
