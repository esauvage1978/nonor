# Les P'tits Plats de Nonor

Site vitrine pour **Les P'tits Plats de Nonor**, traiteur événementiel dirigé par Éléonore Lemaire.

## Prestations

- Petit déjeuner en livraison
- Planches apéritives
- Menus complets pour soirées et fêtes de fin d'année
- Traiteur pour mariages

## Stack technique

- [Astro](https://astro.build/) 7
- TypeScript
- CSS natif avec variables de charte graphique

## Charte graphique

| Couleur | Code |
|---------|------|
| Noir | `#000000` |
| Or / Bronze | `#C5A070` |
| Blanc | `#FFFFFF` |
| Crème | `#FAF8F5` |

## Développement

```bash
npm install
npm run dev
```

Le site est accessible sur [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── components/     # Header, Footer, ServiceCard
├── layouts/        # Layout principal
├── pages/          # Accueil, Prestations, Contact
├── styles/         # CSS global et variables
public/
└── images/         # Logo et assets statiques
```
