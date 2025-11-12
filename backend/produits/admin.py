from django.contrib import admin

# Register your models here.

from .models import Produit

@admin.register(Produit)
class ProduitAdmin(admin.ModelAdmin):
    list_display = ('nom', 'type_produit', 'quantite', 'seuil_minimum')