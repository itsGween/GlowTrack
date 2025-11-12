# GlowTrack
GlowTrack est une application web de gestion d’inventaire développée avec React pour le frontend et Django REST Framework pour le backend. Elle permet de suivre, gérer et organiser facilement les produits d’un stock à travers une interface moderne et intuitive.

Fonctionnalités principales
  
  Ajouter un produit
  Modifier un produit
  Supprimer un produit
  Afficher la liste de tous les produits
  Générer automatiquement une liste d’achat (produits dont le stock est inférieur au seuil minimum)

Technologies utilisées

  Backend (API REST)
    Django 5+
    Django REST Framework
    SQLite (par défaut)

  Frontend
  ReactJS
  Axios (pour communiquer avec l’API)
  CSS pour le design

Structure du projet
  Inventaire/
  │
  ├── backend/
  │   ├── backend/
  │   ├── produits/
  │   │   ├── models.py        # Modèle Produit
  │   │   ├── serializers.py   # Conversion en JSON
  │   │   ├── views.py         # Logique API (CRUD)
  │   │   └── admin.py         # Interface admin
  │   └── manage.py
  │
  ├── frontend/
  │   ├── src/
  │   │   ├── App.js           # Composant principal React
  │   │   ├── components/Produits.js  # Formulaire produit (ajout/modif)
  │   │   ├── axiosConfig.js   # Configuration Axios
  │   │   └── App.css          # Styles
  │
  └── README.md

Fonctionnement rapide

  L’utilisateur ajoute des produits avec un nom, une description, une quantité et un seuil minimum.
  Si la quantité devient inférieure au seuil, le produit apparaît automatiquement dans la liste d’achat.
  Les données sont stockées dans la base SQLite via l’API Django REST.


Auteur
  Gween Hans-Berryl Kangah
  Étudiante en Génie Informatique — Projet de Programmation Distribuée
