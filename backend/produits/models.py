from django.db import models

# Create your models here.

class Produit(models.Model):
    nom = models.CharField(max_length=100)
    description = models.TextField()
    type_produit = models.CharField(max_length=100)
    quantite = models.IntegerField()
    seuil_minimum = models.IntegerField()

    def __str__(self):
        return self.nom