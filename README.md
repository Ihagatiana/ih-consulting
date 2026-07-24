# IH Consulting

Site vitrine multilingue (Français, English, Malagasy) pour IH Consulting —
conseil et produits digitaux. Construit avec **React + Vite** et **react-i18next**.

## Démarrage

```bash
npm install
npm run dev      # serveur de développement → http://localhost:5173
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Structure

```
src/
├─ main.jsx              Point d'entrée + router + i18n
├─ App.jsx               Layout + routes
├─ i18n.js               Configuration i18next (fr / en / mg)
├─ index.css             Thème clair (variables CSS)
├─ locales/
│  ├─ fr/translation.json
│  ├─ en/translation.json
│  └─ mg/translation.json
├─ data/products.js      Catalogue produits (id + icône)
├─ components/           Navbar, Footer, LanguageSwitcher
└─ pages/                Home, Products, Consulting, About, Contact
```

## Multilingue (i18n)

- Les textes sont dans `src/locales/<lang>/translation.json`.
- Les trois fichiers partagent **exactement les mêmes clés**.
- Langue par défaut : `fr`. La langue est détectée depuis le navigateur puis
  mémorisée dans `localStorage`.
- Pour ajouter une langue : créer `src/locales/<code>/translation.json`,
  puis l'ajouter dans `resources`, `supportedLngs` et l'objet `languages`
  dans `src/i18n.js`.

## À personnaliser

- **Coordonnées** : e-mail / téléphone dans `Footer.jsx` et `Contact.jsx`.
- **Prix & produits** : `products.items.*` dans les fichiers de traduction,
  et la liste dans `src/data/products.js`.
- **Couleurs** : variables `--primary` etc. en haut de `src/index.css`.
- **Formulaire de contact** : actuellement front-end seulement (démo).
  Brancher un backend / service e-mail dans `Contact.jsx` (`handleSubmit`).
```
