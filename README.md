# Gestion de Catalogue Produits - Angular 19 & Spring Boot

Application web de gestion de catalogue produits développée avec Angular 19 (architecture Standalone sans `NgModule`) et connectée à une API REST Spring Boot. Ce projet correspond à l'activité pratique encadrée par Pr. Mohamed YOUSSFI.

## Stack technique

| Couche | Technologies |
| --- | --- |
| Frontend | Angular 19.2 (Standalone Components, Control Flow `@if` / `@for` / `@else`, `HttpClient`, RxJS, `FormsModule`) |
| Interface UI | Bootstrap 5, Bootstrap Icons |
| Backend | Java 21, Spring Boot, Spring Web MVC, Spring Data JPA, Lombok |
| Base de données | H2 (en mémoire) |

## Architecture du frontend (`src/app`)

```text
src/
├── app/
│   ├── home/
│   │   └── home.component.*          # Page d'accueil
│   ├── products/
│   │   ├── products.component.ts     # Logique, appels HTTP, filtre et formulaire
│   │   └── products.component.html   # Vue tableau, recherche et ajout produit
│   ├── services/
│   │   └── product.service.ts        # Communication REST avec le backend (port 8083)
│   ├── app.component.*               # Barre de navigation globale et <router-outlet>
│   ├── app.config.ts                 # Configuration du routeur et provideHttpClient()
│   └── app.routes.ts                 # Définition des routes (/home, /products)
└── styles.css                        # Import global Bootstrap 5 & Bootstrap Icons
```

## Endpoints REST (Backend `productapp` sur le port `8083`)

Le contrôleur `ProductRestController` expose les routes suivantes avec `@CrossOrigin("*")` pour autoriser les requêtes depuis `http://localhost:4200` :

| Méthode | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/products` | Récupère la liste complète des produits |
| `GET` | `/products/{id}` | Récupère un produit par son identifiant |
| `POST` | `/products` | Ajoute un nouveau produit |
| `PATCH` | `/products/{id}` | Bascule l'état `selected` d'un produit |
| `DELETE` | `/products/{id}` | Supprime un produit par son identifiant |

## Installation et exécution

### 1. Backend Spring Boot (`productapp`)

1. Ouvrir le projet `productapp` dans IntelliJ IDEA.
2. Vérifier que `src/main/resources/application.properties` contient `server.port=8083`.
3. Exécuter la classe `ProductappApplication`.
4. Vérifier l'API sur `http://localhost:8083/products`.

### 2. Frontend Angular (`inset-app-angular`)

```bash
git clone [https://github.com/oboussamaboustane-eng/inset-app-angular.git](https://github.com/oboussamaboustane-eng/inset-app-angular.git)
cd inset-app-angular
npm install --legacy-peer-deps
ng serve
```

Ouvrir ensuite `http://localhost:4200` dans le navigateur.

## Progression et captures d'écran

### Étapes 1 à 3 : Initialisation, Bootstrap 5 et Routage

Initialisation du workspace Angular 19 en mode standalone, intégration de Bootstrap 5 et Bootstrap Icons dans `src/styles.css`, création de `HomeComponent` et `ProductsComponent`, et configuration de la navigation (`routerLink` et `<router-outlet>`).

![Navigation et page d'accueil](captures/etape3-home.png)

### Étape 4 : Vue Produits avec la syntaxe Angular 19

Mise en place du tableau des produits avec les blocs `@if`, `@for` (avec `track p.id`) et `@else`, le pipe `currency:'EUR'` et les badges de statut.

![Liste des produits avec control flow Angular 19](captures/etape4-products.png)

### Étape 5 : Refactorisation avec `ProductService`

Délégation de la gestion des données à `ProductService` via l'injection de dépendances et implémentation de la suppression avec boîte de confirmation.

![Suppression d'un produit via ProductService](captures/etape5-delete.png)

### Étape 6 : Connexion HTTP et gestion CORS

Activation de `provideHttpClient()` dans `app.config.ts`, consommation de l'API Spring Boot (`http://localhost:8083/products`) via `Observable` dans `ProductService`, et vérification des échanges réseau avec `@CrossOrigin("*")`.

![Requête HTTP 200 OK et configuration CORS](captures/etape6-http-cors.png)

### Étape 7 : Exercice d'approfondissement

Ajout des fonctionnalités avancées sur `/products` :
- Formulaire d'ajout de produit (`POST /products`) avec `FormsModule` et `ngModel`
- Bascule de l'état `selected` au clic sur le badge (`PATCH /products/{id}`)
- Barre de recherche pour filtrer les produits en temps réel

![Application finale avec recherche, formulaire d'ajout et toggle](captures/etape7-final.png)

## Auteur

Oussama Boustane ([GitHub](https://github.com/oboussamaboustane-eng))
