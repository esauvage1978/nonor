# Administrer la page d'accueil — Les P'tits Plats de Nonor

Tout le contenu modifiable se trouve dans **`src/content/`** (fichiers JSON).
Chaque texte existe en deux langues : `{ "fr": "…", "en": "…" }`.
Après une modification : `npm run build` (le build **refuse** un fichier mal rempli et indique la ligne fautive), puis déploiement avec `scripts/deploy.ps1`.

> Le site est statique : les dates (campagnes, carte de saison) sont évaluées **au moment du build**.
> Pensez à reconstruire/déployer le jour où une campagne doit apparaître. Une campagne dont la date de fin est
> dépassée est aussi masquée automatiquement dans le navigateur.

## Ordre et visibilité des sections — `accueil-sections.json`
L'ordre du fichier = l'ordre sur la page. `"visible": false` masque une section.
Identifiants (ne pas renommer) : `hero`, `reassurance`, `campagne`, `gourmandises`, `nonor`, `occasions`,
`realisations`, `avis`, `fonctionnement`, `zone`, `faq`, `contact`. Les titres (`kicker`, `title`, `intro`) se modifient ici.

## Bannière d'accueil — `hero.json`
Titre, sous-titre, photo (nom de fichier dans `src/assets/photos/`), texte alternatif et deux boutons.

## Campagnes saisonnières — `campagnes.json`
| Champ | Rôle |
|---|---|
| `statut` | `"publie"` ou `"brouillon"` |
| `priorite` | la plus grande l'emporte si deux campagnes se chevauchent |
| `debut` / `fin` | `AAAA-MM-JJ`, inclus |
| `kicker`, `title`, `titleAccent`, `description` | textes |
| `points` | liste à puces (dates limites, créneaux…) |
| `imageDesktop` / `imageMobile` | illustrations **sans texte** dans `src/assets/campagnes/` |
| `cta`, `ctaSecondaire` | `route` = identifiant de page (`contact`, `carte-fin-annee`, `prestation-menus`…), `#ancre` ou `/chemin/` ; `prestation` pré-sélectionne le formulaire (`petit-dejeuner`, `planches`, `menus`, `mariage`, `autre`) |

Pour une nouvelle campagne : dupliquer le modèle `saint-valentin-2027`, compléter avec l'offre réelle, passer en `"publie"`.

## Carte de saison — `cartes.json` (page `/carte-fin-annee/`)
Dates limites, créneaux de livraison, règlement, modes de paiement et sections de la carte.
Un article = `nom`, `detail` (facultatif), `unite` (ex. « par personne ») et `tarifs` (liste `{ "libelle", "prix" }`).
Un prix `null` n'est pas affiché. Les données structurées (schema.org `Menu`) sont générées automatiquement.
Flyer téléchargeable : déposer l'image dans `src/assets/cartes/` et indiquer son nom dans `"flyer"` (converti en WebP au build).
`"publie": false` retire la page (redirection vers l'accueil).

## Nos gourmandises — `univers.json`
Quatre univers ; `tarifIndicatif` affiche un repère de prix (toujours indiquer sa source, ex. la carte de fin d'année).

## Occasions — `occasions.json` · FAQ — `faq.json`
`"visible"` / `"publie"` : `false` tant que l'information n'est pas confirmée. La FAQ génère aussi les données structurées `FAQPage`.

## Réalisations — `galerie.json`
La section et son lien de menu n'apparaissent qu'à partir de **`galerieMinPhotos`** photos visibles (réglage, 6 par défaut),
pour ne pas répéter les mêmes images. Uniquement de vraies photos de prestations de Nonor.

## Avis — `temoignages.json`
Uniquement de vrais avis, avec l'accord du client. Dupliquer le bloc `modele-a-dupliquer` et passer `"visible": true`.
La section reste invisible tant qu'aucun avis n'est publié (ou que la note Google n'est pas complète dans les réglages).

## Réglages — `reglages.json`
`googleAvisUrl`, `googleNote`, `googleNombreAvis` (les trois sont nécessaires pour afficher la note),
`whatsapp` (numéro au format international sans « + », ex. `33612345678` ; vide = pas de bouton),
`instagram`, `facebook` (URL ; vide = pas d'icône), `portrait`/`portraitAlt` (photo d'Éléonore dans `src/assets/photos/`).

## Location de matériel — `location.json` (pages `/location-materiel/` et `/en/equipment-rental/`)
Chaque article du simulateur se renseigne ici.

| Champ | Rôle |
|---|---|
| `id` | identifiant technique stable (ne pas renommer une fois en ligne) |
| `ordre` | ordre d'affichage (1, 2, 3…) |
| `categorie`, `nom`, `description`, `unite` | textes bilingues |
| `prix` | tarif TTC à l'unité (nombre), ou `null` (« prix à venir ») |
| `prixProvisoire` | `true` affiche « Prix provisoires, à titre indicatif » sur la page, sur l'article et dans le total. Passer à `false` dès que le tarif d'Éléonore est confirmé. Quand plus aucun article n'est provisoire, le bandeau disparaît automatiquement. |
| `caution`, `quantiteMax` | nombre, ou `null` s'ils ne sont pas communiqués (ne pas inventer) |
| `image` | nom de fichier (PNG) déposé dans `src/assets/location/` (ex. `mange-debout.png`). Les 7 articles ont déjà une icône or dédiée ; laisser vide réaffiche l'icône Lucide de secours |
| `icone` | `table`, `armchair`, `tablecloth`, `napkin`, `wine`, `plate` ou `utensils` |

Dupliquer un bloc pour ajouter un article, puis reconstruire et déployer.
Les tarifs actuellement publiés sont des approximations de marché, clairement marquées provisoires, le temps qu'Éléonore communique ses prix réels.

Le bouton « Demander un devis » ouvre le formulaire de contact avec la prestation « Location de matériel » et le détail de la sélection dans le message (`?prestation=location-materiel&message=`).

## Formulaire de contact
`public/envoyer-demande.php` envoie la demande à l'adresse de Nonor (fonction `mail()` d'o2switch),
avec champ piège anti-robots. `/contact/?prestation=menus#formulaire` pré-sélectionne la prestation.
`?message=` pré-remplit le message s'il est encore vide (utilisé par le simulateur de location).
