"""
URL configuration for backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from Homes.views import HomePage, HomeDetailPage, get_cart, AddItem, product_in_card, delhome, create_home, userhomes, userdelhome

urlpatterns = [
    path('admin/', admin.site.urls),
    path("home/", HomePage, name = "homepage"),
    path("api/", include("User.urls")),
    path("home/<int:id>", HomeDetailPage, name = "HomeDetaiPage" ),
    path("get_cart/", get_cart, name = "favcart"),
    path("product_in_cart/", product_in_card, name="product_in_cart"),
    path("add_items/", AddItem, name = "AddItem"),
    path("delete/<int:pk>", delhome, name="delhome"),
    path("api/rent/", create_home, name="createhome"),
    path('userdelethome/<int:pk>', userdelhome, name='userdeletehome'),

]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)