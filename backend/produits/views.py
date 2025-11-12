from rest_framework import viewsets
from rest_framework.permissions import AllowAny  
from .models import Produit
from .serializers import ProduitSerializer

class ProduitViewSet(viewsets.ModelViewSet):
    queryset = Produit.objects.all()
    serializer_class = ProduitSerializer

    permission_classes = [AllowAny]
