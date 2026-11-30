# Objectif 18 — prépa concours caporal SPP

Web app (PWA) de préparation au concours externe de caporal de sapeur-pompier professionnel.
Fonctionne sans Firebase (données sur le téléphone) ; la synchro en ligne est optionnelle.

## Mise en ligne (GitHub Pages)
1. Sur GitHub (compte thib0703), créer un dépôt public **objectif-18**.
2. Envoyer tout le contenu de ce dossier à la racine du dépôt (bouton « Add file » > « Upload files »).
3. Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. L'appli est en ligne sur `https://thib0703.github.io/objectif-18/`.

## Installation sur l'iPhone de Val
1. Ouvrir le lien dans **Safari**.
2. Bouton Partager > **Sur l'écran d'accueil**.
3. Ouvrir l'appli depuis l'icône (plein écran, marche hors ligne).
4. Rappels : Plus > Réglages > Rappels > « Ajouter au calendrier ».
5. Bip Luc Léger : couper le mode silencieux de l'iPhone pour entendre les bips.

## Synchro Firebase (optionnelle)
1. Console Firebase > Ajouter un projet **objectif-18** (Analytics inutile).
2. Authentication > Commencer > activer **E-mail/Mot de passe**.
3. Firestore Database > Créer (mode production, région europe-west).
4. Firestore > Règles : coller le contenu de `firestore.rules`, publier.
5. Paramètres du projet > Vos applications > icône Web `</>` > enregistrer l'appli, copier `firebaseConfig`.
6. Coller les valeurs dans `js/firebase-config.js`, renvoyer ce fichier sur GitHub.
7. Authentication > Paramètres > Domaines autorisés : ajouter `thib0703.github.io`.
8. Dans l'appli : Plus > Réglages > Synchro > « Créer le compte ».

## Structure
- `js/data.js` : barèmes, épreuves, questions, checklists (contenu modifiable)
- `js/engine.js` : phases, programme adaptatif, séances, notes, générateur de QCM maths
- `js/store.js` : sauvegarde locale + Firebase
- `js/app.js` : interface
- `sw.js` : hors ligne. Changer `CACHE = 'obj18-v1'` en v2, v3… à chaque mise à jour.

## Sources réglementaires
Décret n° 2020-1474 et arrêté du 30 novembre 2020 (épreuves physiques communes).
Barème Luc Léger : lignes officielles 8, 9, 10, 14, 16 à 20/20 ; notes intermédiaires estimées.
