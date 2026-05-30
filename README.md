# ReserveTable — Restaurant Reservation System

ReserveTable est une application web développée avec **React** qui permet de gérer les réservations d’un restaurant, d’assigner des tables, de combiner plusieurs tables et de visualiser l’occupation de la salle en temps réel.

## Objectif du projet

Ce projet a été créé pour démontrer mes compétences en développement front-end avec **React**, **JavaScript**, la gestion d’état, la création de composants réutilisables, la logique métier et le design responsive.

L’application simule un système de réservation utilisé dans un restaurant. Elle inclut un plan de salle interactif, une gestion des statuts de réservation et une logique de capacité permettant d’éviter l’assignation d’une table trop petite pour un groupe de clients.

## Fonctionnalités principales

- Ajouter une nouvelle réservation
- Supprimer une réservation
- Modifier le statut d’une réservation
- Rechercher une réservation par nom, téléphone ou email
- Filtrer les réservations par statut
- Afficher des statistiques dynamiques
- Sauvegarder les données avec `localStorage`
- Sélectionner une réservation
- Assigner une table à une réservation
- Vérifier automatiquement si une table possède assez de places
- Afficher un message d’erreur si la table sélectionnée est trop petite
- Proposer les tables adaptées selon le nombre d’invités
- Combiner plusieurs tables côte à côte
- Calculer automatiquement la capacité totale des tables combinées
- Afficher visuellement les tables jumelées sur le plan de salle
- Libérer les tables lorsqu’une réservation est supprimée ou annulée

## Technologies utilisées

- React
- JavaScript
- HTML
- CSS
- Vite
- localStorage

## Concepts React utilisés

- Composants React
- Props
- `useState`
- `useEffect`
- Formulaires contrôlés
- Rendu conditionnel
- Listes dynamiques avec `map`
- Manipulation de tableaux avec `filter`, `find` et `reduce`
- Séparation de la logique dans des fichiers utilitaires
- Structure de projet modulaire

## Structure du projet

```txt
src/
├── components/
│   ├── Hero.jsx
│   ├── StatsGrid.jsx
│   ├── ReservationForm.jsx
│   ├── FloorPlan.jsx
│   ├── ReservationList.jsx
│   └── ReservationCard.jsx
│
├── data/
│   └── restaurantTables.js
│
├── utils/
│   └── reservationUtils.js
│
├── App.jsx
├── App.css
└── main.jsx
```

## Compétences démontrées

Ce projet met en pratique plusieurs compétences importantes en développement front-end :

- Création d’une interface utilisateur avec React
- Gestion des données et de l’état de l’application
- Organisation du code en composants réutilisables
- Mise en place d’une logique métier réaliste
- Gestion des formulaires et des interactions utilisateur
- Utilisation du stockage local du navigateur
- Création d’un affichage dynamique selon les actions de l’utilisateur
- Structuration claire d’un projet React

## Améliorations futures

- Ajouter une authentification utilisateur
- Connecter l’application à une base de données comme Supabase ou Firebase
- Ajouter un calendrier de réservations
- Ajouter une gestion des horaires de service
- Ajouter une limite de réservations par plage horaire
- Ajouter un mode administrateur
- Ajouter un système de notifications
- Ajouter une vue mobile optimisée pour tablette de restaurant

## Statut du projet

Le projet est fonctionnel et représente une première version complète d’un système de réservation de restaurant côté front-end.

Il pourra être amélioré par la suite avec un back-end, une base de données et une authentification utilisateur.