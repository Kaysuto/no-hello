# 👋 No Hello

**No Hello** est une application web conçue pour éduquer les utilisateurs sur l'étiquette de discussion productive. Elle encourage les gens à poser leurs questions immédiatement plutôt que de simplement dire "**Bonjour**" et d'attendre une réponse.

💡 Inspiré par [nohello.net](https://www.nohello.net/).

> ⚠️ **Note** : Ce projet n'est pas à prendre trop au sérieux ! Cependant, si vous voyez l'URL de ce site dans le statut ou la bio de quelqu'un, **préparez-vous à être ignoré** si vous lui envoyez seulement "Bonjour !". 👻

## ⚙️ Stack technique

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

Bâti sur **Next.js 16 (App Router + Turbopack)**, **React 19**, **Tailwind CSS 4**, **shadcn/ui** (Radix, style Rhea), **Framer Motion** et **TypeScript 6**.

Le site est entièrement statique : aucune route API, aucune clé, aucun service tiers.

## 🗂️ Structure de la page

La page d'accueil suit un parcours narratif :

1. **Hero** — l'accroche, puis le « Bonjour » solitaire envoyé comme un vrai message (animation de frappe, 10 langues) et deux actions : voir l'exemple, copier le message à partager.
2. **Comparison** — trois conversations posées sur la même échelle de minutes : le vide hachuré est le temps perdu. Chronologie jouable, minutes perdues et concentration restante par scénario.
3. **Concept** — l'analogie du téléphone en grand, puis la conséquence, la solution et le résultat.
4. **Usage** — le lien à mettre en bio et le message prêt à envoyer, présenté comme une bulle.

## ✨ Fonctionnalités

- 🌍 **Internationalisation** — 5 langues intégrées (FR / EN / ES / DE / JA), instantanées et sans réseau. Pour toute autre langue, la traduction de page du navigateur (Chrome, Edge, Safari…) prend le relais : l'attribut `lang` de la page suit la langue affichée pour qu'elle soit proposée correctement.
- 🎨 **Thèmes light & dark** — une encre sur papier gris, inversée en mode sombre ; la seule couleur signale le temps perdu. Toggle dans la navbar, suivi automatique de la préférence système.
- 🧭 **Scroll spy** — la section active est soulignée dans la navigation.
- 📋 **Partage en un clic** — message customisé prêt à coller, copié dans le presse-papier depuis le hero, le menu mobile ou la section Usage.
- ⚡ **Comparateur interactif** — 3 scénarios côte à côte sur grand écran, un à la fois sur mobile, chronologie jouable minute par minute.
- 🔒 **Respect de la vie privée** — ni publicité, ni pistage, ni mesure d'audience ; seules les préférences (langue, thème) sont stockées localement.
- 🛡️ **En-têtes de sécurité** — CSP, anti-clickjacking, `nosniff`, HSTS et `Permissions-Policy`, définis dans `next.config.ts`.
- 📱 **Responsive** — desktop / tablette / mobile, menu hamburger avec sections étiquetées (Navigation, Préférences, Liens).
- ♿ **Accessibilité** — labels ARIA, focus rings, contrastes AA, sémantique HTML correcte.
- 🚀 **SEO** — métadonnées Open Graph & Twitter, `sitemap.xml`, `robots.txt`, `metadataBase` configuré.

## 🤝 Open Source

Ce projet est **Open Source** ! Le code est disponible librement pour apprendre, modifier ou contribuer.
Les Pull Requests et Issues sont les bienvenues sur GitHub.

## 🚀 Commencer

Prérequis : **Node.js 20.9 ou plus récent** (24 LTS conseillé).

1.  **Cloner le dépôt** :
    ```bash
    git clone https://github.com/Kaysuto/no-hello.git
    ```
2.  **Installer les dépendances** :
    ```bash
    npm install
    ```
3.  **Lancer le serveur de développement** :
    ```bash
    npm run dev
    ```

Ouvrez [http://localhost:3000](http://localhost:3000) avec votre navigateur pour voir le résultat. Aucune variable d'environnement n'est nécessaire.

## 📁 Structure du projet

```
app/
  layout.tsx       ← Root layout (theme provider, translation provider, footer)
  page.tsx         ← Page d'accueil
  globals.css      ← Couleurs des deux thèmes, hachures, échelle de temps
  opengraph-image.tsx ← Image de partage (police dans assets/)
  not-found.tsx    ← Page 404
  robots.ts / sitemap.ts

components/
  navbar/          ← Desktop nav (scroll spy), mobile menu, sections partagées
  ui/              ← Composants shadcn/ui générés (ne pas modifier à la main)
  comparison-section.tsx    ← Trois conversations sur une échelle de minutes commune
  concept-explanation.tsx   ← L'argument, en texte
  usage-section.tsx         ← Lien pour la bio et message à copier
  theme-toggle.tsx          ← Bascule clair/sombre
  translation-context.tsx   ← Langue courante + dictionnaire actif
  ...

lib/
  hooks/
    use-active-section.ts   ← IntersectionObserver pour le scroll spy
    use-mounted.ts
    use-scroll-to-section.ts
  translations.ts           ← Les 5 langues intégrées (FR / EN / ES / DE / JA)
  constants.ts              ← Section IDs, langues, liens externes
```

## 📦 Scripts

```bash
npm run dev        # Serveur de dev (Turbopack)
npm run build      # Build de production
npm run start      # Lancer le build de production
npm run lint       # ESLint
```
