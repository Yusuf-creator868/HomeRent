from django.urls import path
from .views import CusromRefreshTokenView, CustomTokenObtainPairView, logout, register, is_authenticated
from Homes.views import userhomes

urlpatterns = [
    path("token/", CustomTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", CusromRefreshTokenView.as_view(), name="token_refresh"),
    path("logout/", logout, name="logout"),
    path("register/", register),
    path("authenticated/", is_authenticated),
    path('userhomes/', userhomes, name='user-posts'),

]