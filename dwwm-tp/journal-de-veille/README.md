<!-- Modèle d'une entrée du journal de veille : copiez ce bloc en haut de README.md à chaque veille. -->
# Mon journal de veille

**Veille : Les mots de passes.**<br>
**Source** : [CNIL] (https://www.cnil.fr/fr).<br>
(en anglais si possible)<br>
**Ce que j'ai appris** : <br>
Authentification à double facteur ou certificat electronique.<br>
Renouveler régulièrement le mot de passe.<br>
Créer un mot de passe robuste ( long et complèxe ).<br>
**Pourquoi c'est utile pour un développeur web** :<br>
C'est utile pour protéger ses données, son travail, ...<br>
**Ce que je vais faire ou vérifier** :<br>
Faire des connections à double facteur lorsque possibe et changer régulièrement mes mots de passe...

## 📅 20 novembre 2026
**Veille : toSorted** <br>
**Source** : [MDN] (https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted).<br>
Nom : Change Array by Copy.<br>
Auteurs : Ashley Claymore et Robin Ricard.<br>
Année : 2023;<br>
Version ECMAScript : ES2023.<br>
toSorted vient de Change Array by Copy, année de publication prévue 2023 (liste vérifiée le 10/11/2026), avec toReversed, toSpliced et with.

##
**Veille : Les nouveautés de Javascript.**
**Source** : [TC39] (https://tc39.es/).<br>
JavaScript (officiellement ECMAScript).<br>
Le Comité technique Ecma 39 (TC39) est chargé de faire évoluer le langage de programmation ECMAScript et de rédiger la spécification. Le comité fonctionne par consensus et a le pouvoir discrétionnaire de modifier le cahier des charges comme bon lui semble. Cependant, le processus général pour apporter des modifications à la spécification est le suivant.

## 📅 30 novembre 2026
**Veille : L’antisèche de l’OWASP sur la prévention du XSS.**
**Source** : [OWASP] (https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).<br>
Règles applicables au projet : afficher toute donnée avec textContent (« safe sinks ») ; ne jamais mettre une donnée extérieure dans innerHTML; valider les saisies.<br>
Lors de l'affichage de texte avec JavaScript, attribuez-le à textContent propriété d'un élément ordinaire tel qu'un<div> . Cela crée un nœud de texte sans analyser HTML; il n'encode pas la valeur en HTML. Passez le texte original sans le pré-encoder. Ne l'utilisez pas pour un script ou un contenu de style non fiable; HTMLScriptElement.textContent définit le code exécutable.

## 📅 04 décembre 2026
**Veille :  Cookies et traceurs : que dit la loi ?**
**Sources** : [cnil] (https://www.cnil.fr/sites/cnil/files/atoms/files/lignes_directrices_de_la_cnil_sur_les_cookies_et_autres_traceurs.pdf)<br>
(https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi).<br>
Le cadre juridique applicable.<br>
L'article 5(3) de la directive 2002/58/CE modifiée en 2009 pose le principe : 
d'un consentement préalable de l'utilisateur avant le stockage d'informations sur son terminal ou l'accès à des informations déjà stockées sur celui-ci ;
sauf si ces actions sont strictement nécessaires à la fourniture d'un service de communication en ligne expressément demandé par l'utilisateur ou ont pour finalité exclusive de permettre ou faciliter une communication par voie électronique.<br>
L’article 82 de la loi Informatique et Libertés transpose ces dispositions en droit français.<br>

La CNIL rappelle que le consentement prévu par ces dispositions renvoie à la définition et aux conditions prévues aux articles 4(11) et 7 du RGPD. Il doit donc être libre, spécifique, éclairé, univoque et l’utilisateur doit être en mesure de le retirer, à tout moment, avec la même simplicité qu’il l’a accordé.<br>

Afin de rappeler et d’expliciter le droit applicable au dépôt et à la lecture de traceurs dans le terminal de l’utilisateur, la CNIL a adopté le 17 septembre 2020 des lignes directrices, complétées par une recommandation visant notamment à proposer des exemples de modalités pratiques de recueil du consentement.<br>

 Les lignes directrices de la CNIL sur les cookies et autres traceurs (délibération n° 2020-091), point 13 et article 5 (CNIL, s. d.-b).<br>
 
Le localStorage est-il concerné ?
Oui, le localStorage est concerné.<br>
  
Quels traceurs sont dispensés de consentement ?<br>
Traceurs exemptés du recueil du consentement.<br>
49. En l’état des pratiques portées à sa connaissance, la Commission estime que les<br>
traceurs suivants peuvent, notamment, être regardés comme exemptés : 
les traceurs conservant le choix exprimé par les utilisateurs sur le dépôt de
traceurs,les traceurs destinés à l’authentification auprès d’un service, y compris ceux visant à assurer la sécurité du mécanisme d’authentification, par exemple en limitant les tentatives d’accès robotisées ou inattendues,
 les traceurs destinés à garder en mémoire le contenu d’un panier d’achat sur un
site marchand ou à facturer à l’utilisateur le ou les produits et/ou services
achetés, les traceurs de personnalisation de l'interface utilisateur (par exemple, pour le choix de la langue ou de la présentation d’un service), lorsqu’une telle personnalisation constitue un élément intrinsèque et attendu du service, les traceurs permettant l'équilibrage de la charge des équipements concourant à un service de communication.
Les traceurs permettant aux sites payants de limiter l’accès gratuit à un
échantillon de contenu demandé par les utilisateurs (quantité prédéfinie et/ou
sur une période limitée), certains traceurs de mesure d’audience, sous les réserves mentionnées ci-après.
  
Les favoris de votre projet en font-ils partie ?<br>
les lignes directrices de 2020 (délibération n° 2020-091, point 13) citent explicitement « le “local storage” mis en œuvre au sein du standard HTML 5 » parmi les technologies visées par l’article 82 : le localStorage est bien un traceur au sens de la CNIL (CNIL, s. d.-b). Dispense : l’article 5 exempte les opérations « strictement nécessaires à la fourniture d’un service de communication en ligne à la demande expresse des utilisateurs » (point 46), et cite « notamment » les traceurs de personnalisation de l’interface « lorsqu’une telle personnalisation constitue un élément intrinsèque et attendu du service » (point 49). Les favoris ne sont pas cités nommément : les rattacher à ces exemptions (enregistrés à la demande de l’utilisateur, pour lui seul, sans autre finalité) reste une interprétation, à présenter comme telle. La recommandation du même jour (délibération n° 2020-092, point 49) conseille d’informer quand même les utilisateurs de ces traceurs exemptés, par exemple dans la politique de confidentialité (CNIL, s. d.-c) : lien direct avec les mentions légales de la semaine 10. Veille reprise de l’ancienne semaine 9 ; adresses des quatre sources contrôlées le 19/11/2026 (elles répondent), phrase de l’OWASP relue le même jour. Les deux délibérations de la CNIL (PDF) ont été relues le 19/11/2026 : délibération n° 2020-091, point 13 (le « local storage » cité mot pour mot), article 5 (titré « Articles 5 – Sur les traceurs exemptés de consentement » dans le PDF), point 46 (citation exacte) et point 49 (citation exacte, la liste est introduite par « notamment ») ; délibération n° 2020-092, point 49 (l’article 82 n’impose pas d’informer, mais la Commission le recommande, par exemple dans la politique de confidentialité). Chaque point cité est conforme : rien n’a été retiré.

## 📅 11 décembre 2026
**Veille : Mixed content**
**Source** : [MDN] (https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content)<br>
"Mixed content" refers to securely loaded web pages that use resources to be fetched via HTTP or another insecure protocol. This kind of web page is potentially unsafe because any resources that are sent insecurely can be viewed, possibly revealing sensitive information, and/or modified by an attacker. Scripts are particularly dangerous because they can modify any aspect of the page, but all types of resources have some risk. For example, images can be modified to give the user false or misleading information, or to change the apparent function of a button.<br>

Mixed content in a web page is divided into two categories: "upgradable content" and "blockable content". Browsers should automatically upgrade requests for upgradable content from HTTP to HTTPS, and block requests for the blockable content. <br>
**2 types :**
Mixed content in a web page is divided into two categories: "upgradable content" and "blockable content". Browsers should automatically upgrade requests for upgradable content from HTTP to HTTPS, and block requests for the blockable content.

## 📅 18 décembre 2026
**Veille  : « fin de vie » (End-Of-Life, EOL)**
**Source** : [Node.js] (https://nodejs.org/en/about/eol)<br>
Why and how Node.js releases reach End-Of-Life.<br>

Major versions of Node.js are released, patched, and designated End-Of-Life on a predictable schedule. As it's not feasible to maintain all release lines in perpetuity, after a planned maintenance period, a Node.js major release line will stop being maintained by the project.<br

- No more vulnerability fixes: When new security releases reveal issues and patches in newer major lines, even if the same vulnerability affects EOL release lines, there will not be any new releases for them. Users still clinging on to EOL release lines and using affected code paths will be immediately vulnerable to attacks exploiting these disclosed vulnerabilities.<br>

- Tool-chain breakage: EOL releases may no longer dynamically link to newer versions of the shared libraries they depend on, blocking or breaking system updates.<br>

- Ecosystem drift: Many popular user-land packages drop support for EOL Node.js releases over time. When an application clings onto outdated packages, it may suffer from even more unfixed vulnerabilities and bugs, further drifting away from ecosystem norm.<br>

- Compliance red flags: Many industry audits forbid unmaintained runtimes.