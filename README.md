# Docteur, j’ai un petit souci…

Un petit jeu narratif humoristique : on incarne une psychologue-sexologue qui reçoit ses patients dans son cabinet (inspiré du vrai), on choisit ses réponses, et chaque choix fait bouger cinq jauges (confiance, bien-être, compréhension, alliance… et patience de la psy). Chaque consultation a plusieurs fins.

- Semaine 1 : 10 consultations complètes du lundi au vendredi : Gérard, Clémence, Jean-Michel, Nadia & Bruno, Albert, Philippe, Aurélie, Thibault, Kévin et Yann.
- Semaine 2 : les 10 patients reviennent en **séance de suivi** (`src/data/patients/suivis/`). Chaque suivi a un champ `suiteDe` et reçoit les drapeaux `s1`, `s1_<fin>`, `s1_<type>` et `s1_bien`/`s1_dur` selon la fin obtenue en semaine 1.
- Grand final : « La galette du cabinet » (`src/data/finale.ts`, écran `Finale.tsx`). Chaque patient dit un mot qui dépend de sa fin de suivi, puis vient le mot de la fin (modifiable dans `src/data/config.ts`).
- Quand on rejoue un patient, il se souvient de sa visite précédente.
- 29 fins différentes, 19 succès, une étagère de souvenirs, un agenda sur 3 jours, un bilan de fin de journée avec la fatigue de la psy.
- 3 niveaux de difficulté (Stagiaire, Titulaire, Cheffe de service).
- Ordinateur, tablette et téléphone. Sauvegarde automatique dans le navigateur. Aucun serveur, aucune IA : tout est écrit à l’avance.

> Fiction humoristique : le jeu ne prétend pas enseigner une pratique clinique réelle.

---

## 1. Jouer tout de suite (sans rien installer)

Le jeu existe sous forme d’**un seul fichier** : `docteur-petit-souci.html` (c’est le fichier `dist/index.html` renommé).

1. Double-cliquez sur le fichier : il s’ouvre dans votre navigateur (Chrome, Firefox, Edge ou Safari).
2. C’est tout. Il fonctionne même sans Internet.

La progression est enregistrée **dans le navigateur utilisé**. Si vous ouvrez le fichier dans un autre navigateur ou sur un autre appareil, la partie repart de zéro.

---

## 2. Lancer le jeu depuis le code (pour le modifier)

### Étape 1 : installer Node.js (une seule fois)

1. Allez sur <https://nodejs.org>.
2. Téléchargez la version **LTS** (le gros bouton de gauche) et installez-la en cliquant sur « Suivant » jusqu’au bout.
3. Vérifiez que ça marche :
   - **Windows** : touche Windows, tapez `PowerShell`, Entrée.
   - **Mac** : `Cmd + Espace`, tapez `Terminal`, Entrée.
   - Dans la fenêtre qui s’ouvre, tapez `node -v` puis Entrée. Un numéro du type `v22.x.x` doit s’afficher.

### Étape 2 : récupérer le code

- Soit vous décompressez l’archive `.zip` du jeu (clic droit → « Extraire tout » sur Windows, double-clic sur Mac).
- Soit, si vous avez Git : `git clone https://github.com/thomas-byte-cmyk/JeuPsy.git`

### Étape 3 : ouvrir un terminal dans le dossier du jeu

- **Windows** : ouvrez le dossier dans l’Explorateur, cliquez dans la barre d’adresse, tapez `powershell` puis Entrée.
- **Mac** : dans le Terminal, tapez `cd ` (avec un espace), glissez le dossier du jeu dans la fenêtre, puis Entrée.

### Étape 4 : installer et lancer

```bash
npm install        # la première fois seulement (1 à 2 minutes)
npm run jouer      # lance le jeu et ouvre le navigateur
```

Le jeu s’ouvre sur `http://localhost:5173`. Chaque modification d’un fichier est visible immédiatement. Pour arrêter : `Ctrl + C` dans le terminal.

### Autres commandes utiles

```bash
npm run verifier   # joue TOUS les chemins de TOUTES les consultations et signale les erreurs
npm run build      # fabrique le fichier unique dist/index.html (à renommer et à partager)
```

---

## 3. Ajouter ou modifier un patient (sans toucher au moteur)

Les dialogues sont des **données**, séparées du moteur. Tout se passe dans `src/data/`.

1. Copiez `src/data/patients/gerard.ts` sous un nouveau nom, par exemple `philippe.ts`, et changez `export const gerard` en `export const philippe`.
2. Remplissez la fiche : nom, âge, métier, motif, apparence (`look`), décor (`decor`), indices (`clues`).
3. Écrivez l’arbre dans `nodes`. Chaque nœud contient :
   - `phase` : `accueil`, `discussion`, `exploration` ou `conclusion` ;
   - `lines` : les répliques, par exemple `{ s: 'philippe', m: 'triste', t: 'Bonjour…' }` (`s` = qui parle : l’identifiant du personnage, `psy` ou `narr` pour la narration ; `m` = l’expression) ;
   - puis **une seule** sortie : `choices` (3 ou 4 réponses), `next` (enchaînement automatique), `branch` + `else` (aiguillage selon les jauges ou les drapeaux) ou `ending` (une fin).
4. Chaque choix a un `tag` (écoute, empathie, curiosité, conseil, jugement, absurde, silence, direct) et des effets `fx` : `{ confiance: 10, comprehension: 5, set: ['un_drapeau'], clues: ['un_indice'] }`.
5. Écrivez les fins dans `endings` (titre, type, étoiles, épilogue, diagnostic, règlement, objet-souvenir).
6. Ajoutez le patient dans `src/data/patients/index.ts` et un créneau dans `src/data/calendar.ts`.
7. Écrivez ses répliques de retour (`retour`) : ce qu’il dit quand il revient, selon la fin précédente.
8. Lancez `npm run verifier`, puis `npm run enchainements -- philippe` pour relire chaque transition de dialogue.
7. Lancez `npm run verifier` : le script signale les nœuds orphelins, les fins jamais atteintes, les impasses et les boucles.

Les textes de personnalisation (nom sur la plaque, dédicace) sont dans `src/data/config.ts`.

---

## 4. Structure

```
src/
  engine/        le moteur (ne connaît aucun patient)
    types.ts         format des données
    consultation.ts  jauges, choix, conditions, fins
    progression.ts   agenda, fatigue, succès, sauvegarde (localStorage)
  data/          tout le contenu
    patients/        un fichier par patient (arbres narratifs)
    patients/suivis/ les séances de suivi de la semaine 2
    finale.ts        le grand final (la galette du cabinet)
    calendar.ts      jours, créneaux, liste d’attente
    achievements.ts  les succès
    commonEndings.ts la fin « la psy craque »
    config.ts        personnalisation
  art/           cabinet et personnages dessinés en SVG
  screens/       accueil, agenda, consultation, bilan, fin de journée, succès, options
scripts/
  verifier-arbres.ts  vérification automatique de toutes les branches
```

## 5. Mettre le jeu en ligne (facultatif)

Pour obtenir une adresse web à ouvrir sur un téléphone : allez sur <https://app.netlify.com/drop>, créez un compte gratuit, puis glissez-déposez le fichier `docteur-petit-souci.html` renommé en `index.html` dans un dossier. Netlify donne une adresse du type `https://quelque-chose.netlify.app`.
