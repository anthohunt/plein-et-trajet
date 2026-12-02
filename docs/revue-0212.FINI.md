# Revue du 02/12/2026 — plein-et-trajet : terminé

- Branche : https://github.com/anthohunt/plein-et-trajet/tree/revue-0212 (rien n'est fusionné dans `main`)
- Comparaison avec main : https://github.com/anthohunt/plein-et-trajet/compare/main...revue-0212
- CI verte sur le dernier commit de code (`6df5295`) : https://github.com/anthohunt/plein-et-trajet/actions/runs/46908496008
- Audit complet (47 critiques, avec leurs preuves) : [`docs/audit-0212.md`](audit-0212.md)
- État vérifié ici : `npm test` donne 23 fichiers et 285 tests qui passent hors ligne (avant : 1 échec sans réseau, plus 1 faux positif). `npm run build` passe.

## Ce qui a été fait sur la branche (un commit par intention)

1. Ajout du rapport d'audit.
2. README EN et FR repris de la branche `refonte` : aperçu animé et schéma d'architecture. L'aperçu est fait de vraies captures de l'appli en ligne ; le schéma est sobre. Le texte décrit l'appli réelle, sans l'écran d'estimation retiré. Il donne le lien de la démo et celui de l'APK, et signale la panne de la recherche de voiture. Les fichiers sont copiés, pas fusionnés : l'historique de `refonte` n'entre pas.
3. Test `commune-gps` rendu hors ligne. IGN et Photon sont simulés, et deux cas sont ajoutés (repli sur Photon, aucune réponse). Le faux positif `undefined === undefined` est corrigé.
4. Dépendances :
   - `@playwright/test`, inutilisé, est retiré.
   - Capacitor est aligné en 8.6.0.
   - `npm audit fix` fait passer les alertes de 4 à 1.
   - La version passe à 1.2.1, comme dans le build Android.
   - Le champ `engines` et le fichier `.nvmrc` sont ajoutés.
5. Workflow GitHub Actions `ci.yml` : `npm ci`, `npm test` et `npm run build` à chaque push.
6. Code mort supprimé : `Trajets.tsx` et les 5 fichiers qui ne servaient qu'à lui, soit 1 375 lignes.
7. Tests d'exemple du gabarit Capacitor supprimés.
8. Commentaires corrigés là où ils décrivaient une CI ou des secrets GitHub inexistants, ou renvoyaient vers des documents privés absents (`docs/pipeline/*`, `stack-decisions.md`, `tests/e2e/*`).
9. Fichiers de test renommés selon ce qu'ils vérifient. Par exemple, `m3-round4` devient `peages-trace-et-ecran-moteurs` et `durcir-r1` devient `lecture-tolerante-et-requetes-eea`.
10. Accents rétablis dans `.env.example` et `scripts/build-apk.sh`. Les fixtures GPX nomment Albi au lieu de « la ville de départ ». `docs/SOURCES-DONNEES.md` a désormais un titre français.
11. `SECURITY.md` ajouté.
12. README :
    - badge CI ;
    - liens démo et APK en tête ;
    - 285 tests hors ligne ;
    - Node 20.19+ ;
    - description du journal technique Android (aucune position) ;
    - glossaire FR→EN pour lire le code.

## Statut de chaque critique de l'audit

| # | Sév. | Critique (résumé) | Statut |
|---|---|---|---|
| A1 | Haute | README sans visuel ni lien de démo | fait |
| A2 | Haute | Meilleur README resté sur `refonte` | fait (contenu repris) ; supprimer `refonte` : à valider par Anthony |
| A3 | Haute | README promet l'estimation de trajet retirée | fait |
| A4 | Moyenne | Ni « pourquoi », ni chiffres | fait en partie : chiffres prouvés (11 pays, 10 min, 285 tests). Paragraphe « why » non fait : il faut qu'Anthony donne la motivation |
| A5 | Moyenne | Pas de schéma d'architecture | fait |
| A6 | Moyenne | « Testée sur deux vrais téléphones » (site) contre « émulateurs » (README) | à valider par Anthony (quelle version est vraie ?) |
| A7 | Moyenne | Panne de la recherche de voiture absente | fait (signalée). Le 02/12, la démo a trouvé le code 5RBU0C, mais ce code était peut-être déjà en cache : à revérifier par Anthony |
| A8 | Moyenne | 3 topics seulement | à valider par Anthony (proposition plus bas) |
| A9 | Basse | Auteur avant le titre | fait |
| A10 | Basse | Description GitHub vague | à valider par Anthony (proposition plus bas) |
| A11 | Basse | `SOURCES-DONNEES.md` : titre anglais, pas de lien | fait |
| A12 | Basse | Dépôt non épinglé sur le profil | à valider par Anthony |
| A13 | Basse | La page ingevision perd le code en ligne du README | à valider par Anthony (côté site) |
| A14 | Haute | Liens Google Drive (adresse mail) dans l'historique de `refonte` | à valider par Anthony : passer ces fichiers Drive en privé, puis supprimer la branche `refonte` |
| A15 | Moyenne | Branches de travail publiques | à valider par Anthony (`refonte`, branches Dependabot, puis `revue-0212` après fusion) |
| A16 | Moyenne | URL de session et processus interne dans l'historique | non fait : il faudrait réécrire l'historique publié. Les nouveaux commits n'en contiennent pas |
| A17 | Moyenne | Journal technique Android non annoncé | fait (README). Un réglage pour le désactiver dans l'appli : non fait (fonctionnalité à décider) |
| A18 | Moyenne | TLS désactivé dans `api/relais-ro.js` | fait en partie : documenté dans `SECURITY.md`. Épingler le certificat : non fait (il faut le certificat du site roumain, inaccessible d'ici) |
| A19 | Basse | « la ville de départ » dans les fixtures | fait |
| A20 | Basse | Google Fonts à l'exécution (RGPD) | non fait (faute de temps ; à faire : héberger les 4 polices dans `public/` et retirer les domaines de la CSP) |
| A21 | Haute | Jargon interne (jalons, rounds, tickets) dans 97 fichiers | fait en partie : noms de tests et renvois trompeurs corrigés. Les autres commentaires restent : il faudrait relire 97 fichiers à la main |
| A22 | Haute | Renvois vers des documents absents | fait |
| A23 | Haute | 1 375 lignes de code mort | fait |
| A24 | Moyenne | Noms de tests et de migrations opaques | tests : fait. Migrations : non fait (renommer des migrations déjà appliquées casse l'historique `supabase db push`) |
| A25 | Moyenne | Code en français, README en anglais | fait en partie : glossaire dans le README |
| A26 | Moyenne | Ni linter ni formateur | non fait (faute de temps ; ajouter ESLint risquait de faire échouer la CI sur 90 lignes longues) |
| A27 | Moyenne | Avertissement de taille masqué | non fait (découper MapLibre demande un vrai travail et un contrôle visuel) |
| A28 | Basse | Tests d'exemple du gabarit Capacitor | fait |
| A29 | Basse | `supabase/config.toml` = gabarit complet | non fait (risque de changer le comportement local de la CLI sans pouvoir le tester ici) |
| A30 | Basse | Pas d'accents dans `.env.example` et `build-apk.sh` | fait |
| A31 | Haute | `npm test` échoue sans réseau, avec un faux positif | fait |
| A32 | Haute | Aucune CI, mais le code en décrit une | fait (vraie CI et commentaires corrigés) |
| A33 | Moyenne | `controle-apk.py` orphelin | fait en partie : documenté comme contrôle à lancer à la main. Il n'est pas branché, faute de SDK Android ici |
| A34 | Moyenne | `@playwright/test` inutilisé | fait |
| A35 | Moyenne | 4 alertes `npm audit` et PR Dependabot ouvertes | fait en partie : 1 alerte reste (`tar` via `@capacitor/cli`, corrigée seulement en tar 8, majeure non garantie par la CLI). Fermer les PR #1 et #2 (rendues inutiles par `npm audit fix`) : à valider par Anthony |
| A36 | Moyenne | Migrations versionnées à modifier à l'installation | non fait (il faut toucher les migrations déjà appliquées en production) |
| A37 | Basse | Node 20 au lieu de 20.19 | fait |
| A38 | Basse | Versions Capacitor désalignées | fait |
| A39 | Basse | « Some » tests appellent l'IGN | fait (aucun ne l'appelle désormais) |
| A40 | Haute | Aucune release ni tag | à valider par Anthony (geste plus bas) |
| A41 | Moyenne | Versions incohérentes | fait en partie : `package.json` en 1.2.1. Le User-Agent `plein-et-trajet/1.0` des fonctions n'est pas changé (il est déployé) |
| A42 | Moyenne | Historique écrasé en un commit | non fait (assumé ; on ne réécrit pas `main`) |
| A43 | Moyenne | Commits en deux langues, contradictoires | non fait sur l'existant. Tous les nouveaux commits sont en anglais |
| A44 | Basse | Identifiant `org.example.pleinettrajet` | à valider par Anthony (le changer casse la mise à jour de l'APK installé) |
| A45 | Basse | Pas de fichiers communautaires | fait en partie : `SECURITY.md` |
| A46 | Moyenne | En retrait des dépôts de référence | fait en partie : badge, démo, APK, captures, CI. Release : voir A40 |
| A47 | Moyenne | Démo non liée, captures absentes du dépôt | fait. Les captures Playwright de la démo, prises le 02/12, confirment qu'elle répond, avec les prix autour d'Albi |

## Réglages GitHub proposés (non appliqués)

- **Description** : `Web and Android app: official fuel prices nearby and the real fuel cost of each trip, from your car and your driving (France + 10 European countries).`
- **Site** : `https://plein-et-trajet.vercel.app` (déjà en place).
- **Topics** : ajouter `react`, `typescript`, `vite`, `capacitor`, `android`, `supabase`, `maplibre`, `open-data`, `fuel-prices`, `gps-tracking`, `france`.
- Épingler le dépôt sur le profil GitHub.
- Activer « Private vulnerability reporting » (Settings → Code security), auquel renvoie `SECURITY.md`.

## Gestes à valider par Anthony

1. Relire `revue-0212`, puis la fusionner dans `main` (PR), et supprimer `revue-0212` après fusion.
2. Passer en privé les deux fichiers Google Drive cités dans l'historique de `refonte`, puis supprimer la branche `refonte`, dont le contenu utile est repris ici.
3. Fermer les PR Dependabot #1 (glob) et #2 (minimatch), rendues inutiles, et supprimer leurs branches.
4. Créer une release `v1.2.1` avec l'APK signé, son SHA-256 et une note. Vérifier au passage que https://projets.ingevision.cloud/plein-et-trajet/plein-et-trajet.apk répond : ce lien n'a pas pu être testé d'ici.
5. Trancher A6 (« deux vrais téléphones » ou émulateurs) et aligner le site ou le README.
6. Revérifier la recherche de voiture avec un code jamais cherché (A7) et retirer la mention de panne si elle est réglée.
7. Côté site ingevision.cloud : garder les balises `<code>` quand la page importe le README (A13).
8. Production : aucun service en ligne n'a été touché. Une précision : pour prendre les captures, l'environnement cloud de cette session (pas le dépôt) a été autorisé à joindre `plein-et-trajet.vercel.app`, `tiles.openfreemap.org`, la base Supabase de la démo et Google Fonts.
