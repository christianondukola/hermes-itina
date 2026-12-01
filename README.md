# Site officiel — Hermès Itina Mayamba

Site institutionnel éditorial construit avec **Next.js App Router, TypeScript, Tailwind CSS, Framer Motion et Lucide React**.

## Démarrage

Prérequis : Node.js 20.9+ et npm.

```bash
npm install
npm run dev
```

Ouvrir http://localhost:3000.

Pour vérifier la compilation de production :

```bash
npm run build
npm start
```

## Structure

```text
app/
  globals.css       # Design system, responsive, motion accessibility
  layout.tsx        # Métadonnées et polices
  page.tsx          # Entrée App Router
components/
  site.tsx          # Navigation, sections, filtres et formulaire citoyen
public/
  images/
    hermes-itina-mayamba.jpg
```

## Fonctionnalités

- Navigation sticky avec effet glassmorphism, menu mobile et barre de progression.
- Hero éditorial avec portrait et indicateurs.
- Présentation du parcours et des engagements.
- Tableau parlementaire filtrable par thématique et recherche instantanée.
- Formulaire citoyen avec validation côté client.
- Animations Framer Motion et respect de `prefers-reduced-motion`.
- Responsive mobile-first.

## Points à compléter avant publication

Les éléments suivants sont volontairement des placeholders, faute de coordonnées et d'URL officielles communiquées :

- Adresse de la permanence, email et téléphone.
- Pages officielles sur les réseaux sociaux.
- Domaine réel dans `app/layout.tsx` (`metadataBase`).
- Mentions légales, responsable éditorial et politique de confidentialité.
- Canal de réception des doléances (API sécurisée, stockage, contrôle anti-spam et procédure de traitement).

**Important :** le formulaire actuel valide les champs dans le navigateur, mais ne transmet et ne stocke aucune doléance. Le message de confirmation le précise explicitement. Il faut connecter un endpoint sécurisé avant la mise en production.

## Vérification factuelle

Le contenu éditorial reprend les informations fournies dans le brief et le document « À propos d'Hermès Itina Mayamba ». Les dates et destinataires des dix initiatives de contrôle et des deux propositions de loi sont repris tels que fournis. Les filtres thématiques constituent une organisation éditoriale de ces entrées, pas une classification officielle.

Le KPI ambigu « 100 % d'engagement » a été remplacé par « AAE + BCP » : les structures sont documentées, mais aucun indicateur mesurable à 100 % n'a été fourni.
