# Live coding du mardi 15/12

Ce dépôt est privé. Il ne contient pour l'instant que le squelette : le sujet arrive mardi, au début de l'épreuve.

## Lundi 14/12 : installer (10 min, avec internet)

1. Acceptez l'invitation à ce dépôt (le lien est dans vos notifications GitHub, ou dans l'e-mail de GitHub).
2. Dans le terminal (Git Bash sous Windows) :

   ```bash
   cd ~/dwwm
   git clone git@github.com:dwwm2627/ecf-s11.git
   cd ecf-s11
   npm install
   npx vitest run verification.spec.js
   ```

3. Vous devez voir : `Tests  1 passed (1)`.
4. Coupez le Wi-Fi, relancez `npx vitest run verification.spec.js` : vous devez voir encore `Tests  1 passed (1)`.
   Rallumez le Wi-Fi.

Réussi si : le test passe Wi-Fi coupé. Ne modifiez rien d'autre dans ce dossier.

## Mardi 15/12 : le sujet

Au début du live coding, quand le formateur le dit : `cd ~/dwwm/ecf-s11`, puis `git pull`. Le sujet arrive :
`agenda/agenda.js`, `agenda.test.js`, `agenda.bonus.test.js`. Puis le Wi-Fi est coupé.

La remise (commit et push dans votre dépôt `dwwm-tp`) est expliquée dans le sujet et sur la page du mardi.
