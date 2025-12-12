# Architecture du Projet Bovin Mobile

## Vue d'ensemble

Application mobile React Native avec Expo Router pour la gestion de bovins, conçue pour fonctionner en mode offline avec synchronisation automatique.

## Structure du Projet

```
bovin_mobile/
├── app/                    # Pages et routing (Expo Router)
│   ├── (auth)/            # Groupe de routes d'authentification
│   │   ├── login.tsx      # Page de connexion
│   │   └── _layout.tsx    # Layout pour les routes auth
│   ├── (tabs)/            # Groupe de routes principales avec tabs
│   │   ├── index.tsx      # Page d'accueil
│   │   ├── ferme/         # Gestion des fermes
│   │   ├── event/         # Gestion des événements
│   │   ├── profile.tsx    # Profil utilisateur
│   │   └── _layout.tsx    # Layout avec navigation par tabs
│   ├── profile/           # Écran de profil (style Facebook)
│   └── _layout.tsx        # Layout racine avec protection des routes
├── components/            # Composants réutilisables
│   ├── ui/               # Composants UI
│   └── UserAvatar.tsx    # Avatar utilisateur cliquable
├── contexts/             # Contextes React
│   └── AuthContext.tsx   # Contexte d'authentification
├── hooks/               # Hooks personnalisés
│   └── useToast.tsx     # Hook pour les notifications toast
├── services/            # Services et logique métier
│   ├── api.tsx          # Service API avec interceptors
│   ├── storage.ts       # Service de stockage local (AsyncStorage)
│   └── network.ts       # Service de gestion réseau (NetInfo)
├── types/               # Types TypeScript
│   └── index.ts         # Types globaux
└── bovin_api/          # API Laravel (backend)
```

## Architecture

### 1. Authentification

- **AuthContext** : Gère l'état d'authentification global
- **Storage Service** : Persiste les tokens et données utilisateur
- **API Service** : Gère les appels API avec refresh token automatique
- **Protection des routes** : Redirection automatique selon l'état d'authentification

### 2. Mode Offline

- **Network Service** : Détecte l'état de connexion (online/offline)
- **Storage Service** : Cache les données localement
- **Offline Queue** : File d'attente pour les actions hors ligne
- **Synchronisation** : Synchronisation automatique lors du retour en ligne

### 3. Design System

- **Gluestack UI** : Bibliothèque de composants principale
- **Material Icons** : Icônes
- **NativeWind** : Styling avec Tailwind CSS
- **Design moderne** : Interface inspirée de Facebook avec animations fluides

### 4. Navigation

- **Expo Router** : Routing basé sur le système de fichiers
- **Tabs Navigation** : Navigation par onglets pour les sections principales
- **Stack Navigation** : Navigation en pile pour les détails

## Technologies

- **React 18.3.1** : Bibliothèque UI
- **React Native 0.81.5** : Framework mobile
- **Expo Router 6.0.15** : Routing
- **Gluestack UI** : Composants UI
- **AsyncStorage** : Stockage local
- **NetInfo** : Détection réseau
- **Axios** : Client HTTP
- **TypeScript** : Typage statique

## Fonctionnalités

### Authentification
- ✅ Connexion par email ou téléphone
- ✅ Gestion des tokens (access + refresh)
- ✅ Persistance de session
- ✅ Déconnexion

### Interface Utilisateur
- ✅ Design moderne et intuitif
- ✅ Avatar utilisateur avec badge
- ✅ Profil style Facebook
- ✅ Navigation par tabs
- ✅ Notifications toast

### Mode Offline
- ✅ Détection de connexion
- ✅ Cache local des données
- ✅ File d'attente des actions
- ✅ Synchronisation automatique

## Installation

```bash
npm install
```

## Développement

```bash
npm start
```

## Configuration API

Modifier l'URL de base dans `services/api.tsx` :

```typescript
const BASE_URL = 'http://192.168.100.7:8000/api';
```

## Bonnes Pratiques

1. **Séparation des responsabilités** : Services, Contexts, Components
2. **Typage TypeScript** : Types définis dans `types/`
3. **Gestion d'erreurs** : Try/catch avec messages utilisateur
4. **Performance** : Lazy loading, memoization
5. **Accessibilité** : Labels, contrastes, tailles de texte

## Prochaines Étapes

- [ ] Implémenter la synchronisation offline
- [ ] Ajouter les notifications push
- [ ] Optimiser les performances
- [ ] Ajouter les tests unitaires
- [ ] Internationalisation (i18n)


