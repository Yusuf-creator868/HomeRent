from rest_framework import serializers
from .models import Home, FavoriteCart, FavoriteItems, Images


class PostHomeSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Images
        fields = ["id", "image"]

class HomeSerializer(serializers.ModelSerializer):
    images = PostHomeSerializer(many = True, read_only = True)
    user = serializers.CharField(source = 'user.username', read_only = True)

    class Meta:
        model = Home
        fields = ["id", "name", "description", "price", "images", "user"]


class FavoriteCartItemSerializer(serializers.ModelSerializer):
    homes = HomeSerializer(read_only = True)
    class Meta:
        model = FavoriteItems
        fields = ["id", "homes", "quantity"]



class FavoritCartSerializer(serializers.ModelSerializer):
    items = FavoriteCartItemSerializer(read_only = True, many = True)
    class Meta:
        model = FavoriteCart
        fields = ["id", "fav_code", "items",]







