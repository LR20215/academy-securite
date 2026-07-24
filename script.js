const mainContent = document.getElementById('main-content');

function showHome() {
    mainContent.innerHTML = `
        <div class="text-center py-5">
            <h1 class="display-5 fw-bold">Bienvenue sur Académie de la sécurité et du secours</h1>
            <p class="lead mt-3">Sélectionne une catégorie dans le menu.</p>
        </div>
    `;
}

function showCategory(cat) {
    let html = '';

    if (cat === 'armee') {
        html = `
            <h2>🏛️ Armée</h2>
            <div class="accordion" id="armeeAcc">
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#a1">Conditions</button></h2><div id="a1" class="accordion-collapse collapse show" data-bs-parent="#armeeAcc"><div class="accordion-body"><div class="placeholder"># 🎖️ CONDITIONS — Rejoindre les Forces armées françaises

---

# 🎯 Objectif du salon

Ce salon présente les conditions générales pour s'engager dans les Forces armées françaises.

L'armée recrute des personnes souhaitant servir la Nation dans différents domaines : combat, protection, maintenance, administration, renseignement, logistique et bien d'autres spécialités.

> ⚠️ Les conditions exactes peuvent varier selon le recrutement, l'armée choisie, le métier et le statut recherché.

---

# 1️⃣ Conditions générales

Pour pouvoir s'engager, il faut généralement :

✅ Être de nationalité française.
✅ Être âgé selon les conditions du recrutement choisi.
✅ Être reconnu apte médicalement.
✅ Posséder les qualités physiques et psychologiques nécessaires.
✅ Avoir une bonne moralité.
✅ Être motivé par l'engagement militaire.

---

# 2️⃣ L'âge

L'âge minimum et maximum dépend :

* du type d'engagement ;
* du niveau de recrutement ;
* du métier choisi.

Les jeunes peuvent notamment découvrir l'univers militaire grâce à différents dispositifs avant un engagement complet.

---

# 3️⃣ La condition physique

Un militaire doit posséder une bonne condition physique.

Elle est importante pour :

* supporter les efforts ;
* travailler en équipe ;
* réaliser les missions ;
* évoluer dans différents environnements.

La préparation doit développer :

🏃 Endurance
💪 Force
⚡ Résistance
🧠 Mental

---

# 4️⃣ Les qualités recherchées

L'armée recherche des personnes possédant :

## 🎖️ Discipline

Respecter les règles et les consignes.

---

## 🤝 Esprit d'équipe

Un militaire travaille rarement seul.

La cohésion est essentielle.

---

## 💪 Motivation

L'engagement demande de la volonté et de la persévérance.

---

## 🧠 Adaptation

Savoir faire face à des situations différentes.

---

## 🇫🇷 Sens du devoir

Être prêt à servir la Nation.

---

# 5️⃣ Les étapes du recrutement

Le recrutement comprend généralement plusieurs étapes :

---

## 📝 Candidature

Le candidat choisit un domaine et dépose sa candidature.

---

## 🧠 Évaluations

Elles peuvent comprendre :

* tests psychotechniques ;
* entretiens ;
* évaluations de motivation.

---

## 🏃 Tests physiques

Ils permettent d'évaluer les capacités sportives du candidat.

---

## 🩺 Visite médicale

Elle vérifie l'aptitude du candidat aux exigences du métier militaire.

---

## 🎖️ Formation militaire

Après réussite, le candidat rejoint une formation adaptée à son engagement.

---

# 6️⃣ Les différents parcours possibles

Selon son niveau et son projet, il est possible de devenir :

## 🪖 Militaire du rang

Premier niveau opérationnel dans de nombreuses spécialités.

---

## ⭐ Sous-officier

Personnel ayant des responsabilités d'encadrement.

---

## 🎖️ Officier

Personnel chargé du commandement et de responsabilités importantes.

---

# 7️⃣ Les valeurs militaires

Tout militaire doit respecter des valeurs fondamentales :

🇫🇷 Honneur
🛡️ Courage
🤝 Esprit d'équipe
⚖️ Respect
🎖️ Discipline
💪 Engagement

---

# 📌 À retenir

✔ L'engagement militaire demande motivation et sérieux.

✔ La condition physique est importante.

✔ Le recrutement comprend plusieurs étapes.

✔ Un militaire doit respecter des valeurs fortes.

✔ Chaque spécialité possède ses propres exigences.

---

# ❓ Questions d'entraînement

**1. Une qualité essentielle pour un militaire est :**

A. La discipline.
B. L'absence de règles.
C. L'individualisme.

---

**2. La visite médicale sert à :**

A. Vérifier l'aptitude du candidat.
B. Choisir l'uniforme.
C. Remplacer les tests.

---

**3. L'armée recherche notamment :**

A. Esprit d'équipe et motivation.
B. Manque de sérieux.
C. Refus des consignes.

---

**4. La préparation physique sert à :**

A. Être capable de répondre aux exigences du métier.
B. Éviter toute activité.
C. Remplacer les formations.

---

**5. Un militaire doit :**

A. Respecter les valeurs et les règles de son institution.
B. Agir sans cadre.
C. Refuser le travail d'équipe.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#a2">Informations</button></h2><div id="a2" class="accordion-collapse collapse" data-bs-parent="#armeeAcc"><div class="accordion-body"><div class="placeholder"># 🎖️ INFORMATIONS — Découvrir les Forces armées françaises

---

# 🎯 Objectif du salon

Bienvenue dans la catégorie **Armée**.

Cette catégorie a pour objectif de faire découvrir l'univers militaire, les missions des forces armées françaises, leurs métiers et les valeurs qui les représentent.

Vous pourrez retrouver ici :

* des informations sur les différentes armées ;
* des cours militaires théoriques ;
* des entraînements ;
* des quiz ;
* des ressources pour les personnes souhaitant découvrir ce domaine.

> ⚠️ Cette catégorie est à but informatif et pédagogique. Elle ne remplace pas les formations officielles dispensées par les forces armées.

---

# 🇫🇷 1️⃣ Les Forces armées françaises

Les Forces armées françaises regroupent plusieurs grandes composantes :

---

# 🪖 Armée de Terre

L'Armée de Terre est principalement chargée des missions terrestres.

Elle intervient notamment dans :

* la protection du territoire ;
* les opérations extérieures ;
* les missions de sécurité ;
* l'aide aux populations.

Elle regroupe de nombreuses spécialités :

* infanterie ;
* blindés ;
* artillerie ;
* génie ;
* transmissions ;
* logistique.

---

# ⚓ Marine nationale

La Marine nationale assure les missions liées aux espaces maritimes.

Elle participe notamment à :

* la protection des intérêts français en mer ;
* la surveillance maritime ;
* la dissuasion nucléaire ;
* les opérations navales.

Elle comprend notamment :

* bâtiments de surface ;
* sous-marins ;
* aéronautique navale ;
* fusiliers marins.

---

# ✈️ Armée de l'Air et de l'Espace

Elle assure les missions aériennes et spatiales.

Ses missions comprennent :

* la surveillance de l'espace aérien ;
* la défense aérienne ;
* les opérations aériennes ;
* les missions spatiales militaires.

Elle comprend notamment :

* pilotes ;
* mécaniciens ;
* contrôleurs ;
* spécialistes techniques.

---

# 2️⃣ Les missions principales des armées

Les Forces armées françaises ont plusieurs missions.

---

## 🛡️ Protéger

Assurer la défense de la Nation et protéger les intérêts français.

---

## 🌍 Intervenir

Participer à des opérations sur le territoire national ou à l'étranger.

---

## 🚨 Secourir et aider

Participer à certaines missions d'aide aux populations lors de crises.

---

## 🕊️ Prévenir les menaces

Surveiller et anticiper les risques pouvant affecter la sécurité.

---

# 3️⃣ Les valeurs militaires

Tout militaire partage des valeurs fondamentales :

## 🇫🇷 Engagement

Servir avec détermination.

## 🎖️ Discipline

Respecter les règles et les ordres.

## 🤝 Cohésion

Faire confiance à ses camarades.

## 💪 Courage

Faire face aux difficultés.

## ⚖️ Respect

Respecter ses équipiers et la population.

---

# 4️⃣ La vie militaire

La vie militaire demande :

* de la rigueur ;
* de l'adaptation ;
* de la disponibilité ;
* un esprit collectif.

Un militaire doit être capable de travailler dans des environnements variés et parfois difficiles.

---

# 5️⃣ Les différents métiers

L'armée ne se limite pas aux métiers de combat.

Elle propose de nombreux domaines :

🔹 Combat
🔹 Maintenance
🔹 Informatique
🔹 Renseignement
🔹 Santé militaire
🔹 Logistique
🔹 Administration
🔹 Transport
🔹 Communication

---

# 6️⃣ L'organisation générale

Les armées fonctionnent grâce à une organisation hiérarchique.

On retrouve notamment :

* militaires du rang ;
* sous-officiers ;
* officiers.

Chaque niveau possède des responsabilités différentes.

---

# 📌 À retenir

✔ Les Forces armées françaises regroupent plusieurs grandes armées.

✔ Chaque armée possède des missions spécifiques.

✔ Le militaire sert la Nation et protège ses intérêts.

✔ Les valeurs principales sont l'engagement, la discipline et la cohésion.

✔ Il existe une grande diversité de métiers militaires.

---

# ❓ Questions d'entraînement

**1. Les Forces armées françaises comprennent notamment :**

A. Armée de Terre, Marine nationale, Armée de l'Air et de l'Espace.
B. Seulement l'Armée de Terre.
C. Des entreprises privées.

---

**2. La Marine nationale agit principalement dans :**

A. Les espaces maritimes.
B. Les tribunaux.
C. Les écoles civiles.

---

**3. Une valeur militaire importante est :**

A. La discipline.
B. L'absence de règles.
C. L'individualisme.

---

**4. L'armée possède :**

A. De nombreux métiers différents.
B. Un seul métier.
C. Aucun domaine technique.

---

**5. La cohésion signifie :**

A. Travailler ensemble et se soutenir.
B. Être seul.
C. Refuser l'entraide.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#a3">Préparations</button></h2><div id="a3" class="accordion-collapse collapse" data-bs-parent="#armeeAcc"><div class="accordion-body"><div class="placeholder"># 🎖️ PRÉPARATION — Se préparer à l'engagement militaire

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les candidats souhaitant rejoindre les Forces armées françaises à se préparer aux différentes exigences du milieu militaire.

La préparation repose sur plusieurs domaines :

* préparation physique ;
* préparation mentale ;
* connaissances générales ;
* discipline personnelle ;
* motivation.

> ⚠️ La préparation permet d'arriver mieux préparé, mais elle ne remplace pas les formations officielles dispensées par les armées.

---

# 1️⃣ Pourquoi se préparer avant l'engagement ?

Entrer dans l'armée demande une adaptation importante.

La préparation permet de développer :

* la résistance physique ;
* la confiance en soi ;
* la discipline ;
* l'autonomie ;
* l'esprit d'équipe.

Un candidat préparé sera plus à l'aise face aux exigences de la formation.

---

# 2️⃣ Préparation physique 🏃

La condition physique est un élément essentiel du métier militaire.

Elle doit développer :

## 🫁 L'endurance

Pour être capable de maintenir un effort dans la durée.

Exemples :

* course à pied ;
* marche ;
* vélo ;
* natation.

---

## 💪 La force

Pour améliorer les capacités musculaires.

Exemples :

* pompes ;
* tractions ;
* gainage ;
* squats.

---

## ⚡ La résistance

Pour supporter des efforts répétés.

Exemples :

* circuits sportifs ;
* exercices avec récupération courte ;
* entraînements réguliers.

---

# 3️⃣ Préparation mentale 🧠

Le mental est aussi important que le physique.

Il faut développer :

## 🎯 La discipline

Être capable de respecter une routine et des objectifs.

---

## 💪 La persévérance

Continuer malgré les difficultés.

---

## 🧘 La maîtrise de soi

Rester calme dans les situations difficiles.

---

## 🤝 L'esprit d'équipe

Comprendre que la réussite dépend du groupe.

---

# 4️⃣ Préparation aux sélections

Selon le recrutement choisi, les candidats peuvent être évalués sur :

* leur motivation ;
* leur personnalité ;
* leurs capacités physiques ;
* leurs connaissances.

Il est important de travailler :

📖 La culture générale
🎤 L'expression orale
🧠 Les tests psychotechniques
🏃 Le sport

---

# 5️⃣ Développer une bonne hygiène de vie

Un futur militaire doit adopter de bonnes habitudes.

Cela comprend :

## 😴 Le sommeil

Dormir suffisamment pour récupérer.

---

## 🍽️ L'alimentation

Avoir une alimentation équilibrée.

---

## 📅 L'organisation

Savoir gérer son temps et ses objectifs.

---

# 6️⃣ La discipline au quotidien

La discipline se construit avec des habitudes simples :

✅ Se lever à heure régulière.
✅ Respecter ses engagements.
✅ Être ponctuel.
✅ Ranger et organiser son environnement.
✅ Aller au bout de ses objectifs.

---

# 7️⃣ Les connaissances à développer

Un candidat peut améliorer sa culture générale grâce à :

* l'histoire de France ;
* les institutions françaises ;
* les missions des armées ;
* l'actualité internationale ;
* les valeurs militaires.

---

# 8️⃣ Exemple de programme hebdomadaire

## Lundi

🏃 Course + lecture d'informations militaires

---

## Mardi

💪 Renforcement musculaire

---

## Mercredi

🧠 Culture générale + repos

---

## Jeudi

🏃 Endurance

---

## Vendredi

💪 Circuit physique

---

## Week-end

📚 Révisions + activité sportive libre

---

# 9️⃣ Les erreurs à éviter

❌ Commencer trop fort et se blesser.
❌ Négliger le sommeil.
❌ Abandonner rapidement.
❌ Se préparer uniquement physiquement.
❌ Oublier l'aspect mental.

---

# 📌 À retenir

✔ Une bonne préparation combine physique et mental.

✔ La discipline se construit chaque jour.

✔ La motivation doit être accompagnée d'efforts réguliers.

✔ Les connaissances sont importantes pour comprendre son engagement.

✔ La progression est plus importante que la perfection.

---

# 📝 Défi préparation

Pendant 30 jours :

☑ Faire du sport régulièrement.
☑ Lire ou apprendre quelque chose chaque jour.
☑ Organiser son emploi du temps.
☑ Travailler sa discipline personnelle.
☑ Suivre ses progrès.

---

# ❓ Questions d'entraînement

**1. Une bonne préparation militaire comprend :**

A. Physique, mental et connaissances.
B. Seulement le sport.
C. Seulement la théorie.

---

**2. La discipline se développe grâce :**

A. Aux habitudes et à la régularité.
B. Au hasard.
C. À l'absence d'organisation.

---

**3. Pourquoi travailler le mental ?**

A. Pour mieux gérer les difficultés.
B. Pour éviter tout effort.
C. Pour remplacer le physique.

---

**4. Un candidat doit développer :**

A. Motivation et persévérance.
B. Négligence et abandon.
C. Désorganisation.

---

**5. La préparation physique doit être :**

A. Progressive et régulière.
B. Excessive dès le début.
C. Inexistante.

---

</div></div></div></div>
            </div>`;
    }

    else if (cat === 'prep-physique') {
        html = `
            <h2>💪 Préparation Physique</h2>
            <div class="accordion" id="prepAcc">
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#p1">Course</button></h2><div id="p1" class="accordion-collapse collapse show" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder">
# 🎯 Objectif du salon

# 🏃 COURSE — Améliorer son endurance et ses performances

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les membres à progresser en course à pied afin d'améliorer :

* l'endurance ;
* le cardio ;
* la vitesse ;
* la résistance à l'effort ;
* la récupération.

La course est une activité essentielle dans de nombreuses préparations physiques, notamment pour les métiers de la sécurité et de la défense.

> ⚠️ L'entraînement doit être adapté au niveau de chacun. La progression régulière est plus importante que la performance immédiate.

---

# 1️⃣ Pourquoi travailler la course ?

La course permet de développer :

## 🫁 L'endurance cardiovasculaire

Elle améliore la capacité du corps à fournir un effort longtemps.

---

## 💪 La résistance physique

Elle aide à supporter des efforts répétés.

---

## 🧠 Le mental

Elle développe :

* la persévérance ;
* la gestion de l'effort ;
* la capacité à dépasser les difficultés.

---

# 2️⃣ Les différents types d'entraînement

---

# 🟢 Course d'endurance

La course d'endurance consiste à courir à une allure confortable pendant une durée plus longue.

Objectifs :

✅ Améliorer le souffle.
✅ Habituer le corps à l'effort.
✅ Développer le cardio.

Exemple :

* 20 à 45 minutes de course tranquille.

---

# 🔴 Fractionné

Le fractionné consiste à alterner des périodes rapides et des périodes de récupération.

Exemple :

* 30 secondes rapides ;
* 30 secondes lentes ;
* répéter plusieurs fois.

Objectifs :

* améliorer la vitesse ;
* augmenter les capacités cardio.

---

# 🟡 Travail de vitesse

Il consiste à réaliser des efforts courts et intenses.

Exemples :

* sprints ;
* accélérations ;
* changements de rythme.

Objectif :

Développer la puissance et la rapidité.

---

# 🔵 Course longue

Elle permet d'améliorer la capacité à tenir un effort prolongé.

Exemple :

* sortie plus longue à allure modérée.

---

# 3️⃣ Construire une progression

Un débutant doit commencer progressivement.

Exemple :

## Semaine 1-2

* Courtes distances.
* Allure tranquille.
* Travail de régularité.

---

## Semaine 3-4

* Augmentation progressive du temps de course.
* Ajout d'exercices de rythme.

---

## Après plusieurs semaines

* Travail de vitesse.
* Distances plus longues.
* Objectifs personnels.

---

# 4️⃣ Exemple de programme débutant

## Séance 1 — Endurance

🏃 25 minutes de course tranquille.

---

## Séance 2 — Fractionné léger

* Échauffement.
* 6 répétitions :

  * 30 secondes rapides ;
  * 1 minute récupération.

---

## Séance 3 — Endurance

🏃 30 à 40 minutes à allure confortable.

---

# 5️⃣ L'échauffement

Avant une séance :

Faire 5 à 10 minutes :

* marche rapide ;
* mouvements articulaires ;
* petites accélérations.

L'échauffement prépare le corps et réduit les risques de blessure.

---

# 6️⃣ La récupération

Après l'effort :

✅ Boire suffisamment.
✅ Dormir correctement.
✅ Laisser le corps récupérer.
✅ Faire des étirements légers si nécessaire.

La récupération fait partie de l'entraînement.

---

# 7️⃣ Les erreurs fréquentes

❌ Courir trop vite dès le début.
❌ Augmenter les distances trop rapidement.
❌ Négliger l'échauffement.
❌ S'entraîner tous les jours sans repos.
❌ Abandonner parce que les progrès prennent du temps.

---

# 8️⃣ Conseils pour progresser

✔ Courir régulièrement.
✔ Noter ses performances.
✔ Fixer des objectifs réalistes.
✔ Varier les entraînements.
✔ Être patient.

---

# 📌 À retenir

✔ L'endurance se construit avec la régularité.

✔ Il faut progresser étape par étape.

✔ Le fractionné améliore la vitesse et le cardio.

✔ La récupération est indispensable.

✔ Une bonne technique permet de mieux courir.

---

# 📝 Défi course — 30 jours

Objectif :

🏃 Courir régulièrement pendant 1 mois.

À suivre :

☑ Nombre de séances réalisées.
☑ Distance parcourue.
☑ Temps réalisé.
☑ Sensations après l'effort.

---

# ❓ Questions d'entraînement

**1. L'endurance permet :**

A. De tenir un effort plus longtemps.
B. D'éviter toute activité physique.
C. De supprimer l'entraînement.

---

**2. Le fractionné consiste à :**

A. Alterner effort intense et récupération.
B. Courir toujours au même rythme rapide.
C. Ne jamais accélérer.

---

**3. Avant une séance, il faut :**

A. S'échauffer.
B. Commencer directement au maximum.
C. Ne jamais préparer son corps.

---

**4. Pour progresser il faut :**

A. Être régulier.
B. S'entraîner une seule fois.
C. Abandonner rapidement.

---

**5. La récupération sert à :**

A. Permettre au corps de progresser.
B. Empêcher les progrès.
C. Remplacer l'entraînement.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p2">Musculation</button></h2><div id="p2" class="accordion-collapse collapse" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder">

# 💪 MUSCULATION — Développer sa force et sa résistance

---

# 🎯 Objectif du salon

# 💪 MUSCULATION — Développer sa force et sa résistance

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les membres à développer leurs capacités physiques grâce au renforcement musculaire.

La musculation permet d'améliorer :

* la force ;
* l'endurance musculaire ;
* la résistance physique ;
* la stabilité du corps ;
* la prévention des blessures.

> ⚠️ L'objectif n'est pas uniquement de prendre du volume musculaire, mais de construire un corps solide, résistant et efficace.

---

# 1️⃣ Pourquoi faire de la musculation ?

Dans les métiers de la sécurité et de la défense, le corps doit être capable de supporter :

* des efforts prolongés ;
* du port de matériel ;
* des déplacements difficiles ;
* des situations physiques imprévues.

Le renforcement musculaire aide à être plus performant et plus résistant.

---

# 2️⃣ Les qualités musculaires à développer

---

# 💪 La force

La force correspond à la capacité à produire un effort important.

Elle se développe avec :

* des exercices contrôlés ;
* une progression régulière ;
* une bonne technique.

---

# 🔥 L'endurance musculaire

Elle permet aux muscles de travailler longtemps sans se fatiguer rapidement.

Exemples :

* séries longues ;
* circuits ;
* exercices au poids du corps.

---

# ⚡ La puissance

Elle correspond à la capacité de produire un effort rapidement.

Exemples :

* exercices explosifs ;
* mouvements dynamiques.

---

# 3️⃣ Les exercices essentiels

---

# 🟦 Pompes

Muscles travaillés :

* pectoraux ;
* épaules ;
* triceps.

Objectifs :

* développer la force du haut du corps ;
* améliorer l'endurance musculaire.

---

# 🟩 Tractions

Muscles travaillés :

* dos ;
* bras ;
* épaules.

Objectifs :

* développer la force de tirage ;
* améliorer la puissance du haut du corps.

---

# 🟨 Squats

Muscles travaillés :

* cuisses ;
* fessiers ;
* jambes.

Objectifs :

* renforcer le bas du corps ;
* améliorer la stabilité.

---

# 🟥 Gainage

Muscles travaillés :

* abdominaux ;
* dos ;
* muscles profonds.

Objectifs :

* améliorer la stabilité ;
* renforcer le centre du corps.

---

# 4️⃣ Exemple de séance débutant

## Échauffement

5 à 10 minutes :

* mobilisation des articulations ;
* mouvements dynamiques ;
* préparation musculaire.

---

## Circuit

Faire 3 tours :

💪 10 pompes
🦵 15 squats
🔥 30 secondes de gainage
🏃 20 montées de genoux
⏱️ 1 minute de récupération

Adapter selon son niveau.

---

# 5️⃣ Exemple de programme hebdomadaire

## Jour 1 — Haut du corps

* Pompes
* Tractions ou tirages
* Gainage

---

## Jour 2 — Cardio

* Course
* Travail d'endurance

---

## Jour 3 — Bas du corps

* Squats
* Fentes
* Renforcement jambes

---

## Jour 4 — Repos actif

* Marche
* Mobilité
* Étirements

---

## Jour 5 — Circuit complet

Travail de tout le corps.

---

# 6️⃣ La progression

Pour progresser :

✅ Augmenter progressivement les répétitions.
✅ Améliorer la technique.
✅ Ajouter de la difficulté progressivement.
✅ Être régulier.

La qualité des mouvements est plus importante que la quantité.

---

# 7️⃣ L'importance de la technique

Un exercice mal réalisé peut provoquer des blessures.

Il faut :

* contrôler ses mouvements ;
* garder une bonne posture ;
* éviter de vouloir aller trop vite.

---

# 8️⃣ La récupération

Les muscles progressent pendant les phases de récupération.

Il faut :

😴 Dormir suffisamment.
💧 Bien s'hydrater.
🍽️ Avoir une alimentation équilibrée.
🧘 Respecter les jours de repos.

---

# 9️⃣ Les erreurs à éviter

❌ Vouloir progresser trop rapidement.
❌ Négliger l'échauffement.
❌ Faire les exercices avec une mauvaise technique.
❌ S'entraîner sans repos.
❌ Chercher uniquement l'apparence physique.

---

# 📌 À retenir

✔ La musculation améliore la force et la résistance.

✔ Les exercices au poids du corps sont très efficaces.

✔ La progression doit être régulière.

✔ La technique est essentielle.

✔ Un corps solide aide à être plus performant.

---

# 📝 Défi musculation — 30 jours

Objectif :

Développer une routine de renforcement.

À suivre :

☑ Nombre de séances réalisées.
☑ Nombre de pompes effectuées.
☑ Temps de gainage.
☑ Progression personnelle.

---

# ❓ Questions d'entraînement

**1. La musculation permet principalement de développer :**

A. Force et résistance.
B. Uniquement l'apparence.
C. Aucun bénéfice physique.

---

**2. Le gainage sert notamment à :**

A. Renforcer la stabilité du corps.
B. Empêcher tout mouvement.
C. Remplacer tous les exercices.

---

**3. Pour progresser il faut :**

A. Être régulier et progresser progressivement.
B. Faire n'importe quoi.
C. S'entraîner sans repos.

---

**4. Avant une séance il faut :**

A. S'échauffer.
B. Commencer directement au maximum.
C. Ignorer son corps.

---

**5. La récupération est :**

A. Une partie importante de l'entraînement.
B. Une perte de temps.
C. Inutile.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p3">Cardio</button></h2><div id="p3" class="accordion-collapse collapse" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder"># 🔥 CARDIO — Développer son endurance et son souffle

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les membres à améliorer leurs capacités cardiovasculaires.

Le cardio permet de développer :

* l'endurance ;
* le souffle ;
* la récupération ;
* la résistance à l'effort ;
* la capacité à maintenir une activité physique prolongée.

> ⚠️ Un bon cardio se construit progressivement. La régularité est plus importante que l'intensité.

---

# 1️⃣ Qu'est-ce que le cardio ?

Le cardio correspond aux exercices qui sollicitent principalement :

* le cœur ;
* les poumons ;
* la circulation sanguine.

Son objectif est d'améliorer la capacité du corps à utiliser l'énergie pendant un effort.

---

# 2️⃣ Pourquoi travailler son cardio ?

Une bonne capacité cardiovasculaire permet de :

✅ Tenir un effort plus longtemps.
✅ Récupérer plus rapidement.
✅ Être plus résistant à la fatigue.
✅ Améliorer ses performances sportives.

Dans les métiers de la sécurité et de la défense, le cardio est essentiel pour rester efficace dans la durée.

---

# 3️⃣ Les différents types de cardio

---

# 🟢 Cardio d'endurance

Le but est de maintenir un effort pendant une longue durée.

Exemples :

* course lente ;
* vélo ;
* natation ;
* marche rapide.

Objectifs :

* améliorer le souffle ;
* développer l'endurance générale.

---

# 🔴 Cardio intense

Ce sont des efforts courts mais difficiles.

Exemples :

* sprints ;
* montées rapides ;
* exercices explosifs.

Objectifs :

* améliorer la puissance cardiovasculaire ;
* habituer le corps aux efforts importants.

---

# 🟡 Fractionné cardio

Le fractionné alterne :

* une phase d'effort intense ;
* une phase de récupération.

Exemple :

* 30 secondes rapides ;
* 1 minute lente ;
* répéter plusieurs fois.

Objectifs :

* améliorer la vitesse ;
* augmenter la capacité respiratoire.

---

# 4️⃣ Les exercices cardio efficaces

---

## 🏃 Course

Permet de travailler :

* endurance ;
* souffle ;
* résistance.

---

## 🚴 Vélo

Permet de développer :

* endurance ;
* jambes ;
* récupération.

---

## 🏊 Natation

Travaille :

* respiration ;
* endurance générale ;
* muscles du corps entier.

---

## 🔥 Circuit cardio

Exemple :

Faire plusieurs tours :

* 30 secondes jumping jacks ;
* 30 secondes montées de genoux ;
* 30 secondes burpees ;
* récupération.

---

# 5️⃣ Exemple de séance cardio débutant

## Échauffement

5 à 10 minutes :

* marche rapide ;
* mouvements dynamiques ;
* accélérations progressives.

---

## Séance

30 minutes :

* 5 minutes lentes ;
* 20 minutes à rythme régulier ;
* 5 minutes récupération.

---

# 6️⃣ Exemple de séance cardio avancée

## Fractionné :

Échauffement :

10 minutes.

Puis :

* 10 × 30 secondes rapides ;
* 1 minute récupération entre chaque effort.

Retour au calme :

5 minutes.

---

# 7️⃣ Mesurer sa progression

Pour suivre ses progrès, noter :

📊 Temps de course.
📏 Distance parcourue.
❤️ Sensations pendant l'effort.
⏱️ Temps de récupération.

Les progrès peuvent être visibles après plusieurs semaines de régularité.

---

# 8️⃣ La récupération cardio

Après un effort :

✅ Marcher quelques minutes.
✅ Boire suffisamment.
✅ Dormir correctement.
✅ Laisser le corps récupérer.

La récupération permet d'éviter la fatigue excessive.

---

# 9️⃣ Les erreurs à éviter

❌ Faire uniquement des séances très intenses.
❌ Négliger l'échauffement.
❌ Augmenter trop rapidement la difficulté.
❌ S'entraîner sans repos.
❌ Abandonner parce que les progrès prennent du temps.

---

# 📌 À retenir

✔ Le cardio améliore le souffle et l'endurance.

✔ La progression doit être régulière.

✔ L'intensité doit être adaptée au niveau.

✔ Un bon cardio aide à mieux supporter les efforts physiques.

✔ Course, fractionné et circuits sont de bons outils.

---

# 📝 Défi cardio — 30 jours

Objectif :

Améliorer son endurance.

À suivre :

☑ Nombre de séances cardio.
☑ Temps d'effort.
☑ Distance parcourue.
☑ Amélioration du souffle.

---

# ❓ Questions d'entraînement

**1. Le cardio sert principalement à améliorer :**

A. Le souffle et l'endurance.
B. Seulement la taille des muscles.
C. Aucun aspect physique.

---

**2. Le fractionné consiste à :**

A. Alterner effort et récupération.
B. Faire toujours le même effort.
C. Ne jamais accélérer.

---

**3. Pour progresser en cardio il faut :**

A. Être régulier.
B. Faire une seule séance.
C. Éviter tout effort.

---

**4. La récupération permet :**

A. Au corps de progresser et de se régénérer.
B. De perdre tous ses progrès.
C. D'éviter tout entraînement.

---

**5. Un bon entraînement cardio doit être :**

A. Adapté au niveau de la personne.
B. Toujours maximum dès le début.
C. Sans organisation.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p4">Mobilité</button></h2><div id="p4" class="accordion-collapse collapse" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder"># 🧘 MOBILITÉ — Améliorer ses mouvements et prévenir les blessures

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'apprendre à améliorer sa mobilité, sa souplesse et la qualité de ses mouvements.

La mobilité permet de :

* mieux bouger ;
* améliorer ses performances ;
* réduire les risques de blessures ;
* récupérer plus efficacement.

> ⚠️ La mobilité ne consiste pas seulement à être souple : elle permet surtout d'avoir un corps capable de réaliser correctement ses mouvements.

---

# 1️⃣ Qu'est-ce que la mobilité ?

La mobilité correspond à la capacité d'une articulation à effectuer un mouvement avec :

* une bonne amplitude ;
* un bon contrôle ;
* une bonne stabilité.

Elle concerne notamment :

* les épaules ;
* les hanches ;
* les genoux ;
* le dos ;
* les chevilles.

---

# 2️⃣ Pourquoi travailler sa mobilité ?

Une bonne mobilité permet de :

✅ Améliorer sa technique sportive.
✅ Être plus efficace dans ses mouvements.
✅ Réduire certaines douleurs liées aux mauvaises postures.
✅ Préparer son corps aux efforts physiques.

Dans les métiers physiques, un corps mobile est plus résistant.

---

# 3️⃣ Différence entre mobilité et souplesse

## 🧘 Souplesse

La souplesse correspond principalement à la capacité d'un muscle à s'étirer.

Exemple :

Pouvoir toucher ses pieds avec ses mains.

---

## 🔄 Mobilité

La mobilité correspond à la capacité d'utiliser cette amplitude avec contrôle.

Exemple :

Pouvoir réaliser un mouvement complet correctement.

---

# 4️⃣ Les zones importantes à travailler

---

# 🦵 Les hanches

Les hanches sont importantes pour :

* courir ;
* sauter ;
* changer de direction ;
* réaliser des mouvements de force.

Exercices :

* rotations de hanches ;
* étirements dynamiques ;
* squats contrôlés.

---

# 🦶 Les chevilles

Une bonne mobilité des chevilles aide pour :

* la course ;
* les squats ;
* l'équilibre.

Exercices :

* mouvements de chevilles ;
* flexions contrôlées.

---

# 💪 Les épaules

Les épaules sont très sollicitées avec :

* pompes ;
* tractions ;
* port de charges.

Exercices :

* rotations d'épaules ;
* mouvements avec bâton ;
* étirements adaptés.

---

# 🦴 Le dos

Un dos mobile permet :

* une meilleure posture ;
* de meilleurs mouvements ;
* moins de tensions.

Exercices :

* mouvements du dos ;
* rotations contrôlées ;
* étirements doux.

---

# 5️⃣ Routine mobilité quotidienne (10 minutes)

## 🔥 Échauffement léger

2 minutes :

* marche ;
* mouvements articulaires.

---

## Exercices :

🔄 Rotations de nuque : 10 répétitions.
🔄 Cercles d'épaules : 15 répétitions.
🦵 Mobilité des hanches : 10 répétitions.
🦶 Mobilité des chevilles : 10 répétitions.
🧘 Étirements dynamiques : quelques minutes.

---

# 6️⃣ Mobilité avant le sport

Avant un entraînement, privilégier :

* mouvements dynamiques ;
* activation musculaire ;
* préparation des articulations.

Exemples :

✅ Montées de genoux.
✅ Rotations articulaires.
✅ Petits mouvements actifs.

---

# 7️⃣ Mobilité après le sport

Après l'effort :

* ralentir progressivement ;
* détendre les muscles ;
* favoriser la récupération.

Des étirements doux peuvent être réalisés.

---

# 8️⃣ Les erreurs à éviter

❌ Faire uniquement des étirements sans contrôle.
❌ Forcer sur une douleur.
❌ Négliger les articulations.
❌ Faire les mouvements trop rapidement.
❌ Travailler seulement les muscles visibles.

---

# 9️⃣ Mobilité et préparation militaire

Pour les métiers physiques, la mobilité aide à :

* mieux supporter l'entraînement ;
* être plus efficace ;
* limiter les blessures ;
* garder un corps fonctionnel.

Un bon militaire ou professionnel de sécurité doit être fort, mais aussi capable de bien bouger.

---

# 📌 À retenir

✔ La mobilité améliore la qualité des mouvements.

✔ Elle aide à prévenir certaines blessures.

✔ Elle complète la force et l'endurance.

✔ Elle doit être travaillée régulièrement.

✔ Un corps performant est un corps solide et mobile.

---

# 📝 Défi mobilité — 30 jours

Objectif :

Créer une habitude quotidienne.

Chaque jour :

☑ 5 à 10 minutes de mobilité.
☑ Travail des articulations principales.
☑ Amélioration progressive des mouvements.

---

# ❓ Questions d'entraînement

**1. La mobilité correspond à :**

A. La capacité de bouger correctement avec contrôle.
B. Seulement la taille des muscles.
C. L'absence totale de mouvement.

---

**2. La mobilité permet notamment :**

A. De réduire certains risques de blessures.
B. De supprimer tout effort.
C. D'empêcher les progrès.

---

**3. Avant le sport, il est conseillé de faire :**

A. Une préparation dynamique du corps.
B. Aucun mouvement.
C. Un effort maximal directement.

---

**4. La mobilité concerne :**

A. Les articulations et les mouvements.
B. Seulement les bras.
C. Seulement les jambes.

---

**5. Une bonne préparation physique doit comprendre :**

A. Force, endurance et mobilité.
B. Seulement la force.
C. Aucun travail physique.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p5">Nutrition</button></h2><div id="p5" class="accordion-collapse collapse" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder"># 🥗 NUTRITION — Bien alimenter son corps pour progresser

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'expliquer l'importance de l'alimentation dans une préparation physique.

Une bonne nutrition permet de :

* avoir plus d'énergie ;
* mieux récupérer ;
* améliorer ses performances ;
* maintenir une bonne condition physique.

> ⚠️ La nutrition présentée ici est générale et ne remplace pas les conseils d'un professionnel de santé ou d'un nutritionniste.

---

# 1️⃣ Pourquoi la nutrition est importante ?

L'entraînement provoque des efforts importants pour le corps.

L'alimentation permet de fournir :

* de l'énergie pour l'effort ;
* des nutriments pour récupérer ;
* les éléments nécessaires au bon fonctionnement du corps.

Un bon entraînement sans une bonne alimentation limite les progrès.

---

# 2️⃣ Les grands groupes alimentaires

---

# 🍞 Les glucides — L'énergie

Les glucides sont une source importante d'énergie.

On les retrouve dans :

* riz ;
* pâtes ;
* pommes de terre ;
* pain ;
* fruits.

Ils permettent de maintenir l'énergie pendant les efforts physiques.

---

# 🍗 Les protéines — La récupération

Les protéines participent notamment à la récupération musculaire.

On les retrouve dans :

* viandes ;
* poissons ;
* œufs ;
* produits laitiers ;
* légumineuses.

Elles sont importantes pour réparer les muscles après l'effort.

---

# 🥑 Les lipides — Le fonctionnement du corps

Les lipides sont essentiels au bon fonctionnement de l'organisme.

Sources possibles :

* huiles ;
* noix ;
* poissons gras ;
* avocats.

Ils doivent être consommés dans une alimentation équilibrée.

---

# 🍎 Les vitamines et minéraux

Ils participent au bon fonctionnement du corps.

Sources :

* fruits ;
* légumes ;
* aliments variés.

Ils contribuent notamment :

* à l'énergie ;
* aux défenses du corps ;
* à la récupération.

---

# 3️⃣ L'hydratation 💧

L'eau est essentielle pour les performances physiques.

Une bonne hydratation permet :

* de mieux supporter l'effort ;
* d'aider la récupération ;
* de limiter la fatigue liée au manque d'eau.

Conseils :

✅ Boire régulièrement.
✅ Ne pas attendre d'avoir très soif.
✅ Adapter sa consommation à l'effort et à la chaleur.

---

# 4️⃣ Manger avant l'entraînement

Avant une séance, l'objectif est d'avoir suffisamment d'énergie.

Exemples :

* repas équilibré quelques heures avant ;
* collation légère si nécessaire.

Éviter :

❌ Un repas très lourd juste avant l'effort.
❌ S'entraîner sans énergie régulièrement.

---

# 5️⃣ Manger après l'entraînement

Après un effort, le corps a besoin de récupérer.

Une bonne récupération passe par :

* une alimentation équilibrée ;
* une bonne hydratation ;
* un temps de repos suffisant.

---

# 6️⃣ Exemple d'une journée équilibrée

## 🌅 Petit-déjeuner

Exemples :

* produit laitier ;
* fruit ;
* source de glucides.

---

## 🍽️ Déjeuner

Exemples :

* source de protéines ;
* féculents ;
* légumes.

---

## 🍎 Collation (si besoin)

Exemples :

* fruit ;
* yaourt ;
* aliments adaptés à l'activité.

---

## 🌙 Dîner

Exemples :

* repas équilibré ;
* légumes ;
* protéines selon les besoins.

---

# 7️⃣ Nutrition et métiers physiques

Pour les métiers comme :

* sapeur-pompier ;
* gendarme ;
* militaire ;

le corps doit être capable de supporter :

* l'effort ;
* la fatigue ;
* les journées longues ;
* les conditions difficiles.

Une bonne alimentation participe à cette préparation.

---

# 8️⃣ Les erreurs à éviter

❌ Sauter régulièrement des repas.
❌ Ne manger que des aliments industriels.
❌ Oublier de boire.
❌ Chercher des résultats trop rapides avec des régimes extrêmes.
❌ Négliger le sommeil.

---

# 9️⃣ Les bonnes habitudes

✅ Préparer ses repas.
✅ Varier son alimentation.
✅ Manger suffisamment selon son activité.
✅ Boire régulièrement.
✅ Garder une alimentation durable.

---

# 📌 À retenir

✔ La nutrition joue un rôle important dans la performance.

✔ Les glucides fournissent de l'énergie.

✔ Les protéines participent à la récupération.

✔ L'hydratation est essentielle.

✔ Une bonne alimentation accompagne un bon entraînement.

---

# 📝 Défi nutrition — 30 jours

Pendant 30 jours :

☑ Boire suffisamment d'eau.
☑ Manger plus équilibré.
☑ Préparer ses repas quand possible.
☑ Éviter les excès.
☑ Observer son énergie et sa récupération.

---

# ❓ Questions d'entraînement

**1. Les glucides servent principalement à :**

A. Fournir de l'énergie.
B. Remplacer le sommeil.
C. Supprimer l'effort.

---

**2. Les protéines participent notamment :**

A. À la récupération musculaire.
B. À supprimer toute fatigue.
C. À remplacer l'entraînement.

---

**3. L'hydratation est importante car :**

A. Le corps a besoin d'eau pour fonctionner correctement.
B. Elle ne sert à rien.
C. Elle empêche le sport.

---

**4. Une bonne alimentation doit être :**

A. Équilibrée et adaptée aux besoins.
B. Toujours restrictive.
C. Identique pour tout le monde.

---

**5. Pour progresser physiquement, il faut combiner :**

A. Entraînement, nutrition et récupération.
B. Seulement l'entraînement.
C. Seulement le repos.

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p6">Défis</button></h2><div id="p6" class="accordion-collapse collapse" data-bs-parent="#prepAcc"><div class="accordion-body"><div class="placeholder">

# 🎯 Objectif du salon

# 🏆 DÉFIS — Challenges de préparation physique

---

# 🎯 Objectif du salon

Ce salon propose des défis physiques pour aider les membres à progresser, rester motivés et développer leur discipline.

Les défis permettent de travailler :

* l'endurance ;
* la force ;
* la régularité ;
* le mental ;
* le dépassement de soi.

> ⚠️ Les défis doivent être adaptés au niveau de chacun. L'objectif est de progresser, pas de se blesser.

---

# 📅 Défi de la semaine

## 🏃 Défi Endurance

Objectif :

Courir un total de :

➡️ 5 km / 10 km / 20 km selon son niveau

À remplir :

**Distance réalisée :**
➡️

**Temps total :**
➡️

**Difficulté ressentie :** ⭐⭐⭐⭐⭐

---

# 💪 Défi Force

Objectif :

Réaliser un maximum de :

* pompes ;
* squats ;
* gainage.

Résultat :

**Pompes :**
➡️

**Squats :**
➡️

**Gainage :**
➡️

---

# 🔥 Défi Discipline

Pendant 7 jours :

☐ Faire son entraînement prévu.
☐ Boire suffisamment d'eau.
☐ Dormir correctement.
☐ Faire 10 minutes de mobilité.
☐ Respecter ses objectifs.

---

# 🧠 Défi Mental

Objectif :

Développer sa régularité.

Pendant une semaine :

✅ Ne pas abandonner une séance prévue.
✅ Aller jusqu'au bout de ses objectifs.
✅ Garder une attitude positive.

---

# 🏅 Défis mensuels

## Mois 1 — Le Départ

Objectif :

Créer une routine sportive.

Mission :

☐ 12 séances sportives dans le mois.
☐ Suivre sa progression.
☐ Améliorer une performance.

---

## Mois 2 — Résistance

Objectif :

Développer son endurance.

Mission :

☐ Courir régulièrement.
☐ Améliorer son temps.
☐ Réaliser plusieurs séances cardio.

---

## Mois 3 — Force

Objectif :

Développer sa puissance.

Mission :

☐ Augmenter son nombre de pompes.
☐ Améliorer son gainage.
☐ Renforcer son corps.

---

# 📊 Classement personnel

Chaque membre peut suivre :

🏃 Distance parcourue :

➡️

💪 Meilleure performance :

➡️

🔥 Série de jours réussis :

➡️

📈 Progression :

➡️

---

# 📌 Règles des défis

✅ Respecter ses limites.
✅ Privilégier la qualité à la quantité.
✅ Être régulier.
✅ Encourager les autres membres.
✅ Noter ses résultats.

---

# 🏆 Philosophie du défi

Le but n'est pas d'être le meilleur.

Le but est de devenir meilleur qu'hier.

La discipline quotidienne construit les résultats.

</div></div></div></div>
            </div>
            <button onclick="showProgression()" class="btn btn-success btn-lg w-100 mt-4">📊 Progression des Entraînements</button>`;
    }

    else if (cat === 'gendarmerie') {
        html = `
            <h2>🚔 Gendarmerie</h2>
            <div class="accordion" id="gAcc">
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#g1">Conditions GAV</button></h2><div id="g1" class="accordion-collapse collapse show" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder">👮 Conditions pour devenir Gendarme Adjoint Volontaire (GAV)
Le Gendarme Adjoint Volontaire (GAV) est un militaire de la Gendarmerie nationale qui s'engage pour une durée déterminée afin de participer aux missions de sécurité, d'assistance à la population et de protection du territoire.

Le recrutement est accessible sans concours, mais plusieurs conditions doivent être remplies.

⚠️ Important : Les conditions de recrutement peuvent évoluer. Les informations officielles publiées par la Gendarmerie nationale font toujours foi.

---
✅ Conditions générales
Pour devenir GAV, il faut notamment :

Être de nationalité française.
Être âgé de 17 à moins de 26 ans à la date de dépôt du dossier.
Avoir effectué la Journée Défense et Citoyenneté (JDC), sauf cas particuliers prévus par la réglementation.
Jouir de ses droits civiques.
Avoir un comportement compatible avec l'exercice des fonctions de gendarme.
Être reconnu médicalement apte au service.
Réussir les différentes étapes de sélection.

Aucun diplôme n'est exigé pour candidater au recrutement de GAV.

---

🩺 Aptitude médicale
Les candidats doivent être déclarés aptes lors de la visite médicale réalisée selon les règles applicables à la Gendarmerie nationale.

Cette évaluation permet notamment de vérifier que l'état de santé est compatible avec les exigences du métier.

---

🏃 Condition physique
Une bonne condition physique est fortement recommandée.

Même si le recrutement est accessible sans concours, la formation militaire demande :

de l'endurance ;
de la motivation ;
de la résistance physique ;
de la discipline.

Une préparation sportive avant le recrutement est un véritable avantage.

---
📝 Les étapes du recrutement
Le recrutement comprend généralement plusieurs étapes :

Dépôt de la candidature.
Étude du dossier.
Épreuves de sélection.
Entretien.
Visite médicale d'aptitude.
Enquête administrative.
Incorporation en école de Gendarmerie si le candidat est retenu.

Le déroulement exact peut évoluer selon les besoins de recrutement.

---

🎓 La formation
Les candidats retenus suivent une formation en école de Gendarmerie.

Cette formation comprend notamment :

l'apprentissage de la discipline militaire ;
les connaissances professionnelles ;
la préparation physique ;
les règles de sécurité ;
l'entraînement au maniement des équipements autorisés ;
les valeurs de la Gendarmerie nationale.

À l'issue de cette formation, les GAV rejoignent leur unité d'affectation.

---

⭐ Les qualités recherchées
La Gendarmerie recherche des candidats faisant preuve de :

Respect.
Discipline.
Rigueur.
Honnêteté.
Sens du service public.
Esprit d'équipe.
Sang-froid.
Motivation.
Respect de la hiérarchie.

Les qualités humaines sont aussi importantes que les connaissances.

---

📌 À retenir
✔ Le recrutement de GAV est accessible sans concours.

✔ Il faut être français et avoir entre 17 et moins de 26 ans.

✔ Aucun diplôme n'est exigé.

✔ Une bonne condition physique est recommandée.

✔ Les candidats suivent une formation en école de Gendarmerie avant leur affectation.

✔ Le respect, la discipline et la motivation sont des qualités essentielles.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#g2">Conditions Sous Officier</button></h2><div id="g2" class="accordion-collapse collapse" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder">👮 Conditions pour devenir Sous-officier de Gendarmerie (SOG)
Le Sous-officier de Gendarmerie (SOG) est un militaire de la Gendarmerie nationale. Il exerce des missions de sécurité publique, de police judiciaire, de maintien de l'ordre, de sécurité routière, de renseignement, de secours et de protection de la population.

Le recrutement s'effectue principalement par concours.

⚠️ Important : Les modalités de recrutement peuvent évoluer. Les informations publiées par la Gendarmerie nationale font toujours foi.

---

✅ Conditions générales
Pour se présenter au concours de Sous-officier de Gendarmerie, il faut notamment :

Être de nationalité française.
Jouir de ses droits civiques.
Avoir un comportement compatible avec les fonctions de gendarme.
Être reconnu médicalement apte au service.
Réussir le concours de recrutement.
Réussir les différentes étapes de sélection.

Selon la voie de recrutement choisie (concours externe ou interne), des conditions supplémentaires peuvent s'appliquer.

---

🎓 Niveau d'études
Pour le concours externe, il est généralement demandé d'être titulaire du baccalauréat (ou d'un diplôme ou titre reconnu de niveau équivalent) à la date fixée par la réglementation.

D'autres voies d'accès existent, notamment pour certains militaires ou personnels déjà en service, avec des conditions spécifiques.

---

🩺 Aptitude médicale
Tous les candidats doivent être déclarés aptes lors de la visite médicale réalisée selon les normes applicables à la Gendarmerie nationale.

Cette visite permet de vérifier que l'état de santé est compatible avec les exigences du métier.

---
🏃 Condition physique
Le métier de gendarme demande une bonne condition physique.

Il est fortement conseillé de se préparer avant le concours en développant :

son endurance ;
sa force musculaire ;
son cardio ;
sa résistance à l'effort.

Une bonne hygiène de vie est également un atout.

---

📝 Les étapes du recrutement
Le recrutement comprend généralement :

Dépôt de la candidature.
Vérification des conditions d'accès.
Épreuves écrites du concours.
Épreuves d'admission (dont un entretien avec un jury et, selon les modalités en vigueur, d'autres évaluations).
Visite médicale.
Enquête administrative.
Incorporation en école de Gendarmerie pour les candidats admis.

Les étapes exactes peuvent évoluer selon les sessions de recrutement.

---

🎓 La formation
Les candidats admis suivent une formation en école de Gendarmerie.

Cette formation comprend notamment :

la discipline militaire ;
le droit ;
les techniques professionnelles ;
le tir ;
les interventions ;
la préparation physique ;
les valeurs de la Gendarmerie nationale.

À l'issue de cette formation, les élèves rejoignent leur unité d'affectation.

---

⭐ Les qualités recherchées
Les recruteurs recherchent des candidats capables de faire preuve de :

Discipline.
Intégrité.
Rigueur.
Sang-froid.
Sens du service public.
Esprit d'équipe.
Respect de la hiérarchie.
Capacité d'adaptation.
Motivation.

Le comportement et les qualités humaines sont déterminants.

---

📌 À retenir
✔ Le recrutement de Sous-officier de Gendarmerie s'effectue principalement par concours.

✔ Le concours externe nécessite généralement le baccalauréat (ou un diplôme équivalent).

✔ Les candidats doivent être médicalement aptes.

✔ Une bonne condition physique est indispensable.

✔ Les candidats admis suivent une formation en école de Gendarmerie.

✔ Discipline, rigueur et sens du service public sont des qualités essentielles.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#g3">Conditions Officier</button></h2><div id="g3" class="accordion-collapse collapse" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder"># 👮 Conditions pour devenir Officier de Gendarmerie (OG)

L'**Officier de Gendarmerie (OG)** est un militaire de la **Gendarmerie nationale** chargé d'exercer des responsabilités de commandement, de direction et de gestion. Il encadre des personnels, organise les missions, prend des décisions opérationnelles et participe à la conduite des unités.

Le recrutement s'effectue principalement par **concours**, selon plusieurs voies d'accès.

> **⚠️ Important :** Les modalités de recrutement peuvent évoluer. Les informations publiées par la Gendarmerie nationale font toujours foi.

---

# ✅ Conditions générales

Pour devenir Officier de Gendarmerie, il faut notamment :

* Être de nationalité française.
* Jouir de ses droits civiques.
* Avoir un comportement compatible avec les fonctions de gendarme.
* Être reconnu médicalement apte au service.
* Réussir le concours correspondant à la voie de recrutement choisie.
* Réussir les différentes étapes de sélection.

Selon le concours présenté, des conditions complémentaires peuvent s'appliquer.

---

# 🎓 Niveau d'études

Pour le **concours externe**, il est généralement demandé d'être titulaire d'un **diplôme de niveau bac +5 (master ou équivalent)** à la date fixée par la réglementation.

Il existe également d'autres voies d'accès destinées notamment :

* aux sous-officiers de gendarmerie ;
* aux militaires ;
* à certains fonctionnaires ;
* à des profils spécifiques répondant aux conditions prévues par les textes en vigueur.

---

# 🩺 Aptitude médicale

Tous les candidats doivent être déclarés aptes lors de la visite médicale réalisée selon les normes applicables à la Gendarmerie nationale.

Cette visite permet de vérifier que l'état de santé est compatible avec les exigences du métier.

---

# 🏃 Condition physique

Les officiers doivent posséder une bonne condition physique.

Il est recommandé de travailler régulièrement :

* l'endurance ;
* le renforcement musculaire ;
* le cardio ;
* la mobilité ;
* la résistance à l'effort.

La condition physique reste importante tout au long de la carrière.

---

# 📝 Les étapes du recrutement

Le recrutement comprend généralement :

1. Dépôt de la candidature.
2. Vérification des conditions d'accès.
3. Épreuves d'admissibilité (épreuves écrites selon le concours).
4. Épreuves d'admission (entretien avec un jury et autres évaluations prévues par le concours).
5. Visite médicale.
6. Enquête administrative.
7. Admission en école de formation pour les candidats retenus.

Le contenu des épreuves dépend de la voie de recrutement.

---

# 🎓 La formation

Les candidats admis suivent une formation en école.

Cette formation comprend notamment :

* le commandement ;
* le droit ;
* les techniques professionnelles ;
* la gestion des ressources humaines ;
* la stratégie opérationnelle ;
* la préparation physique ;
* les valeurs militaires ;
* la déontologie.

À l'issue de leur formation, les officiers rejoignent leur première affectation.

---

# ⭐ Les missions d'un officier

Un Officier de Gendarmerie peut notamment :

* Commander une unité.
* Encadrer des militaires.
* Organiser les missions opérationnelles.
* Prendre des décisions de commandement.
* Gérer les moyens humains et matériels.
* Représenter la Gendarmerie auprès des autorités.
* Participer à la conduite d'opérations importantes.

Le rôle de l'officier est avant tout un rôle de commandement et de responsabilité.

---

# ⭐ Les qualités recherchées

Les recruteurs recherchent des candidats capables de faire preuve de :

* Leadership.
* Discipline.
* Intégrité.
* Sang-froid.
* Sens des responsabilités.
* Esprit de décision.
* Esprit d'équipe.
* Respect de la hiérarchie.
* Capacité d'analyse.
* Sens du service public.

Ces qualités sont essentielles pour exercer des fonctions de commandement.

---

# 📌 À retenir

✔ Le recrutement des Officiers de Gendarmerie s'effectue principalement par concours.

✔ Le concours externe nécessite généralement un diplôme de niveau **bac +5 (master ou équivalent)**.

✔ Les candidats doivent être médicalement aptes.

✔ Une bonne condition physique est indispensable.

✔ Les officiers suivent une formation spécifique avant leur première affectation.

✔ Ils exercent principalement des responsabilités de commandement, de gestion et d'encadrement.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#g4">Psychotechnique</button></h2><div id="g4" class="accordion-collapse collapse" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder"># 🧠 PSYCHOTECHNIQUES — Préparation aux tests de sélection

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les candidats à développer leurs capacités de réflexion et de raisonnement grâce à des exercices psychotechniques.

Les tests psychotechniques permettent notamment d'évaluer :

* la logique ;
* l'analyse ;
* la concentration ;
* la mémoire ;
* la rapidité de réflexion.

> ⚠️ Ces exercices sont un entraînement et ne remplacent pas les tests officiels réalisés lors des recrutements.

---

# 1️⃣ Pourquoi les tests psychotechniques existent ?

Les tests psychotechniques permettent d'observer certaines capacités utiles dans les métiers de la sécurité :

* analyser rapidement une situation ;
* comprendre des informations ;
* prendre des décisions réfléchies ;
* rester concentré.

Ils ne mesurent pas uniquement les connaissances, mais également la manière de réfléchir.

---

# 2️⃣ Les principales catégories d'exercices

---

# 🔢 1. Suites logiques

Le principe consiste à trouver une règle permettant de compléter une suite.

Exemple :

**2 - 4 - 6 - 8 - ?**

Réponse :

➡️ 10

Car chaque nombre augmente de 2.

Compétences travaillées :

* observation ;
* logique ;
* rapidité.

---

# 🔤 2. Suites de lettres

Il faut identifier l'ordre ou la logique entre plusieurs lettres.

Exemple :

**A - C - E - G - ?**

Réponse :

➡️ I

Car une lettre est sautée à chaque fois.

---

# 🧩 3. Logique et déduction

Ces exercices demandent d'analyser des informations pour trouver une conclusion.

Exemple :

Tous les gendarmes sont militaires.
Paul est gendarme.

Conclusion :

➡️ Paul est militaire.

---

# 🔄 4. Matrices et formes

Ces exercices utilisent souvent :

* des figures ;
* des symboles ;
* des changements de position.

Ils évaluent :

* l'analyse visuelle ;
* la capacité à repérer des évolutions.

---

# 👀 5. Tests d'attention

Ils évaluent la capacité à rester concentré.

Exemples :

* retrouver des symboles identiques ;
* repérer une différence ;
* comparer rapidement des informations.

---

# 🧠 6. Mémoire

La mémoire est une capacité importante.

Exercices possibles :

* mémoriser une liste de mots ;
* retenir des chiffres ;
* retrouver des informations après un délai.

---

# ⏱️ 7. Rapidité et gestion du temps

Les tests sont souvent chronométrés.

Pour progresser :

✅ Lire rapidement les consignes.
✅ Ne pas rester bloqué trop longtemps.
✅ Garder son calme.
✅ S'entraîner régulièrement.

---

# 3️⃣ Méthodes pour progresser

## 📅 S'entraîner régulièrement

Quelques exercices chaque jour sont souvent plus efficaces qu'une grosse séance occasionnelle.

---

## 🔎 Chercher la logique avant de répondre

Il faut éviter de répondre au hasard.

Toujours chercher :

* une répétition ;
* une augmentation ;
* une diminution ;
* une organisation.

---

## 🧘 Rester concentré

La fatigue peut diminuer les performances.

Il est important de :

* dormir correctement ;
* éviter les distractions ;
* travailler dans de bonnes conditions.

---

# 4️⃣ Conseils pour le jour du test

Avant de commencer :

✔ Lire toutes les consignes.
✔ Gérer son temps.
✔ Ne pas paniquer.
✔ Vérifier ses réponses quand c'est possible.

Pendant le test :

✔ Rester concentré.
✔ Avancer régulièrement.
✔ Ne pas perdre trop de temps sur une question difficile.

---

# 📌 À retenir

✔ Les tests psychotechniques évaluent la façon de réfléchir.

✔ La logique et la concentration se travaillent.

✔ L'entraînement régulier permet de progresser.

✔ La gestion du stress est importante.

✔ La rapidité doit toujours rester accompagnée de précision.

---

# 📝 Exercices d'entraînement

## Exercice 1 — Suite logique

Trouve le nombre suivant :

**5 - 10 - 15 - 20 - ?**

Réponse : _______

---

## Exercice 2 — Suite de lettres

Trouve la lettre suivante :

**B - D - F - H - ?**

Réponse : _______

---

## Exercice 3 — Déduction

Tous les militaires portent un uniforme.

Marc est militaire.

Marc porte-t-il un uniforme ?

Réponse : _______

---

## Exercice 4 — Attention

Trouve l'intrus :

A) Pomme
B) Banane
C) Chaise
D) Orange

Réponse : _______

---

## Exercice 5 — Mémoire

Lis pendant 10 secondes :

**Camion - Montagne - Livre - Chien - Mer**

Cache la liste puis écris les mots dont tu te souviens :

Réponse : _______

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#g5">Oral</button></h2><div id="g5" class="accordion-collapse collapse" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder"># 🎤 ORAL — Préparation à l'entretien Gendarmerie

---

# 🎯 Objectif du salon

Ce salon a pour objectif de préparer les candidats aux épreuves orales de la Gendarmerie.

L'entretien oral permet au jury d'évaluer :

* la motivation du candidat ;
* sa connaissance du métier ;
* sa personnalité ;
* sa capacité à s'exprimer ;
* son comportement.

> ⚠️ Un oral ne consiste pas seulement à réciter des informations : le jury cherche à comprendre la personne, son projet et ses motivations.

---

# 1️⃣ Pourquoi l'entretien oral est important ?

L'oral permet aux recruteurs de découvrir le candidat autrement que par des tests écrits.

Ils cherchent notamment à savoir :

* Pourquoi voulez-vous devenir gendarme ?
* Êtes-vous conscient des exigences du métier ?
* Avez-vous réfléchi à votre engagement ?
* Possédez-vous les qualités nécessaires ?

---

# 2️⃣ La présentation personnelle

La première impression est importante.

Une présentation doit être :

* claire ;
* organisée ;
* naturelle ;
* sincère.

Elle peut contenir :

## 👤 Présentation

* prénom ;
* âge ;
* parcours scolaire ou professionnel ;
* expériences importantes.

---

## 🎯 Projet professionnel

Expliquer :

* pourquoi la Gendarmerie ;
* pourquoi ce métier ;
* ce qui attire dans cette profession.

---

## 💪 Qualités personnelles

Présenter des qualités utiles :

* discipline ;
* sérieux ;
* esprit d'équipe ;
* courage ;
* motivation ;
* capacité d'adaptation.

---

# 3️⃣ Exemple de présentation

> "Bonjour, je m'appelle ________. J'ai ________ ans. Mon parcours m'a permis de développer des qualités comme ________. Je souhaite rejoindre la Gendarmerie car je suis attiré par le service public, le contact humain et les missions de protection de la population. Je suis conscient des exigences du métier et je souhaite m'investir pleinement dans cette voie."

---

# 4️⃣ Les questions fréquentes du jury

---

## ❓ Pourquoi voulez-vous devenir gendarme ?

Le jury cherche à connaître :

* vos motivations ;
* votre réflexion sur le métier ;
* votre envie de servir.

Éviter les réponses trop simples comme :

❌ "Parce que j'aime les armes."
❌ "Parce que c'est un métier d'action."

Préférer :

✅ "Je souhaite exercer un métier utile, au service des citoyens, avec des responsabilités."

---

## ❓ Pourquoi la Gendarmerie et pas un autre métier ?

Il faut montrer que vous connaissez l'institution :

* statut militaire ;
* missions variées ;
* proximité avec la population ;
* esprit d'équipe.

---

## ❓ Quelles sont vos qualités ?

Choisir des qualités réelles et être capable de donner des exemples.

Exemples :

* ponctualité ;
* persévérance ;
* calme ;
* organisation.

---

## ❓ Quels sont vos défauts ?

Il ne faut pas répondre :

❌ "Je n'en ai pas."

Il faut montrer une capacité à progresser.

Exemple :

"J'ai parfois tendance à vouloir trop perfectionner mon travail, mais j'apprends à mieux gérer mon temps."

---

# 5️⃣ L'attitude pendant l'oral

Le comportement compte autant que les réponses.

Il faut :

✅ Regarder le jury.
✅ Parler clairement.
✅ Rester poli.
✅ Garder une posture correcte.
✅ Montrer sa motivation.

---

# 6️⃣ Les erreurs à éviter

❌ Apprendre un texte par cœur sans naturel.
❌ Couper la parole au jury.
❌ Manquer de respect.
❌ Donner des réponses exagérées.
❌ Montrer une mauvaise connaissance du métier.

---

# 7️⃣ La préparation avant l'entretien

Pour progresser :

📚 Se renseigner sur la Gendarmerie.
🗣️ S'entraîner à parler à voix haute.
🎥 Faire des simulations d'entretien.
📝 Préparer son parcours et ses motivations.

---

# 8️⃣ La gestion du stress

Le stress est normal avant un oral.

Pour mieux le gérer :

* préparer sérieusement ;
* respirer calmement ;
* prendre le temps de réfléchir ;
* rester soi-même.

Le jury ne cherche pas quelqu'un de parfait, mais quelqu'un de sérieux et motivé.

---

# 📌 À retenir

✔ L'oral sert à montrer sa motivation et sa personnalité.

✔ Une bonne préparation permet d'être plus à l'aise.

✔ La sincérité est essentielle.

✔ La connaissance du métier est indispensable.

✔ Le comportement compte autant que les réponses.

---

# 📝 Entraînement oral

Réponds aux questions suivantes :

**1. Présentez-vous en 2 minutes.**

Réponse :

---

---

**2. Pourquoi voulez-vous devenir gendarme ?**

Réponse :

---

---

**3. Quelles sont vos trois principales qualités ?**

Réponse :

---

---

**4. Quel est votre plus grand défaut et comment travaillez-vous dessus ?**

Réponse :

---

---

**5. Que représente pour vous l'engagement militaire ?**

Réponse :

---

---

**6. Que savez-vous des missions de la Gendarmerie nationale ?**

Réponse :

---

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#g6">Sport</button></h2><div id="g6" class="accordion-collapse collapse" data-bs-parent="#gAcc"><div class="accordion-body"><div class="placeholder">

# 🏃 SPORT — Préparation physique Gendarmerie

---

# 🎯 Objectif du salon

# 🏃 SPORT — Préparation physique Gendarmerie

---

# 🎯 Objectif du salon

Ce salon a pour objectif d'aider les candidats à développer leur condition physique en vue des concours et de la carrière en Gendarmerie.

La préparation physique permet de développer :

* l'endurance ;
* la force ;
* la résistance à l'effort ;
* la discipline ;
* la régularité.

> ⚠️ L'entraînement doit être progressif et adapté au niveau de chacun. Une bonne préparation se construit dans la durée.

---

# 1️⃣ Pourquoi le sport est important en Gendarmerie ?

Le métier de gendarme peut demander :

* de rester longtemps en activité ;
* de se déplacer rapidement ;
* de gérer des situations physiques difficiles ;
* de conserver son efficacité malgré la fatigue.

Une bonne condition physique permet d'être plus performant et plus résistant.

---

# 2️⃣ Les qualités physiques à développer

---

# 🫁 1. L'endurance

L'endurance permet de maintenir un effort sur une longue durée.

Elle est travaillée grâce à :

* course à pied ;
* vélo ;
* natation ;
* activités cardiovasculaires.

Objectifs :

✅ Améliorer le souffle.
✅ Être capable de tenir un effort prolongé.
✅ Mieux récupérer.

---

# 💪 2. La force

La force est utile pour développer :

* la puissance ;
* la résistance musculaire ;
* la capacité à réaliser certains efforts.

Exercices possibles :

* pompes ;
* tractions ;
* gainage ;
* squats ;
* exercices au poids du corps.

---

# ⚡ 3. L'explosivité

L'explosivité correspond à la capacité à produire un effort intense rapidement.

Elle peut être travaillée avec :

* sprints ;
* exercices dynamiques ;
* changements de rythme.

---

# 🧘 4. La mobilité et la souplesse

La mobilité permet :

* d'améliorer les mouvements ;
* de réduire certains risques de blessure ;
* d'être plus efficace physiquement.

Les étirements et exercices de mobilité peuvent compléter l'entraînement.

---

# 3️⃣ Exemple de semaine d'entraînement

## 🟢 Jour 1 — Cardio

* Course légère
* Travail d'endurance

---

## 🔵 Jour 2 — Renforcement

* Pompes
* Gainage
* Squats
* Tractions ou exercices adaptés

---

## 🟡 Jour 3 — Récupération

* Marche
* Mobilité
* Étirements

---

## 🔴 Jour 4 — Intensité

* Fractionné
* Sprints
* Exercices dynamiques

---

## 🟣 Jour 5 — Renforcement complet

Travail du corps entier.

---

# 4️⃣ Exemple de séance au poids du corps

## Échauffement :

5 à 10 minutes :

* mobilisation des articulations ;
* mouvements dynamiques ;
* montée progressive en intensité.

---

## Circuit :

Faire plusieurs tours :

* 10 pompes ;
* 15 squats ;
* 30 secondes de gainage ;
* 10 fentes par jambe ;
* récupération.

Adapter selon son niveau.

---

# 5️⃣ La régularité avant l'intensité

Une bonne préparation repose sur :

✅ La régularité.
✅ La progression.
✅ La discipline.
✅ La récupération.

Faire trop d'efforts trop rapidement peut provoquer des blessures.

---

# 6️⃣ L'hygiène de vie

La préparation physique passe aussi par :

## 😴 Le sommeil

Il permet au corps de récupérer.

---

## 🍽️ L'alimentation

Une alimentation équilibrée aide à maintenir l'énergie nécessaire.

---

## 💧 L'hydratation

Boire suffisamment est essentiel pendant l'effort.

---

# 7️⃣ Le mental et le sport

Le sport développe également :

* la persévérance ;
* la gestion de l'effort ;
* la confiance en soi ;
* la capacité à dépasser les difficultés.

Ces qualités sont importantes dans le métier.

---

# 8️⃣ Les erreurs à éviter

❌ S'entraîner trop fort dès le début.
❌ Négliger l'échauffement.
❌ Oublier la récupération.
❌ Abandonner par manque de résultats rapides.
❌ Comparer son niveau à celui des autres.

---

# 📌 À retenir

✔ La condition physique est une partie importante de la préparation Gendarmerie.

✔ L'endurance, la force et la résistance doivent être travaillées.

✔ La progression est plus importante que la performance immédiate.

✔ La discipline sportive développe aussi le mental.

✔ Un bon entraînement doit être régulier et adapté.

---

# 📝 Défi entraînement

Objectif : construire une routine régulière.

Pendant 30 jours :

☑ Faire une activité physique plusieurs fois par semaine.
☑ Noter ses progrès.
☑ Améliorer progressivement ses performances.
☑ Garder une bonne récupération.

---

# ❓ Questions d'entraînement

**1. Pourquoi le sport est-il important pour un futur gendarme ?**

Réponse : ____________________

---

**2. Quelles sont les trois grandes qualités physiques à développer ?**

Réponse : ____________________

---

**3. Pourquoi faut-il progresser progressivement ?**

Réponse : ____________________

---

**4. Pourquoi la récupération est-elle importante ?**

Réponse : ____________________

---

</div></div></div></div>
            </div>`;
    }

    else if (cat === 'sapeurs') {
        html = `
            <h2>🚒 Sapeurs-Pompiers</h2>
            <div class="accordion" id="sAcc">
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#s1">Conditions SPV</button></h2><div id="s1" class="accordion-collapse collapse show" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder">🚒 Conditions pour devenir Sapeur-Pompier Volontaire (SPV)
Le sapeur-pompier volontaire (SPV) s'engage à exercer des missions de secours aux personnes, de lutte contre les incendies, de protection des biens, des personnes et de l'environnement, tout en conservant une activité principale (études, emploi, etc.).

---

✅ Conditions générales
Pour devenir SPV, il faut généralement :

Être âgé d'au moins 16 ans (avec l'accord des représentants légaux pour les mineurs) ou 18 ans selon les modalités du SDIS concerné.
Résider à une distance compatible avec les délais d'intervention du centre de secours.
Jouir de ses droits civiques.
Avoir un comportement compatible avec les missions exercées.
Être reconnu médicalement apte à exercer les fonctions de sapeur-pompier volontaire.
S'engager à suivre la formation initiale obligatoire.

---
🩺 Aptitude médicale
Avant tout engagement, un examen médical est réalisé afin de vérifier l'aptitude du candidat.

Selon les situations, des examens complémentaires peuvent être demandés.

---

🏃 Condition physique
Aucun niveau sportif exceptionnel n'est exigé lors du dépôt de candidature.

Cependant, une bonne condition physique est fortement recommandée afin de réussir la formation et d'assurer les différentes missions.

---

📚 Formation
Après votre recrutement, vous suivrez une formation initiale organisée par votre SDIS.

Cette formation comprend notamment :

les bases du secours d'urgence aux personnes ;
les techniques de lutte contre l'incendie ;
les opérations diverses ;
la sécurité individuelle ;
l'utilisation des matériels.

La durée et l'organisation de cette formation varient selon les SDIS.

---

⏱ Disponibilité
Le volontariat demande une réelle implication.

Selon votre centre de secours, il pourra vous être demandé :

d'assurer des gardes ;
de réaliser des astreintes ;
de participer aux formations ;
de prendre part aux manœuvres ;
d'être disponible pour les interventions.

---

📝 Comment candidater ?
Les démarches varient selon les départements, mais elles comprennent généralement :

Déposer une candidature auprès du SDIS ou du centre de secours.
Participer à un ou plusieurs entretiens.
Réaliser les éventuelles évaluations demandées.
Passer la visite médicale.
Signer l'engagement.
Commencer la formation initiale.

---

⚠️ Important
Les modalités de recrutement, les critères de sélection et certaines conditions peuvent varier d'un SDIS à l'autre.

Avant toute démarche, renseignez-vous directement auprès du SDIS de votre département afin d'obtenir les informations les plus récentes et adaptées à votre situation.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s2">Conditions SPP</button></h2><div id="s2" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder">🚒 Conditions pour devenir Sapeur-Pompier Professionnel (SPP)
Le sapeur-pompier professionnel (SPP) est un agent de la fonction publique territoriale. Il exerce à temps plein des missions de secours d'urgence, de lutte contre les incendies, de protection des personnes, des biens et de l'environnement.

---

✅ Conditions générales
Pour devenir sapeur-pompier professionnel, il faut notamment :

Être âgé d'au moins 18 ans.
Être de nationalité française, ou ressortissant d'un État membre de l'Union européenne ou de l'Espace économique européen (selon les conditions prévues par les textes).
Jouir de ses droits civiques.
Ne pas avoir de condamnation incompatible avec l'exercice des fonctions.
Remplir les conditions d'aptitude médicale exigées.
Réussir les épreuves du concours correspondant au grade visé.

---
🎓 Diplôme
Le niveau de diplôme dépend du concours présenté.

Par exemple, certains concours externes de caporal exigent un diplôme de niveau 3 (CAP, BEP ou équivalent), tandis que d'autres recrutements ou concours répondent à des conditions différentes. Il est donc important de consulter les conditions propres au concours visé.

---

🩺 Aptitude médicale
Avant toute nomination, le candidat doit être reconnu médicalement apte à exercer les fonctions de sapeur-pompier professionnel.

Des examens complémentaires peuvent être demandés en fonction de la réglementation en vigueur.

---

💪 Condition physique
Une excellente condition physique est indispensable.

Les concours comprennent des épreuves physiques destinées à évaluer notamment :

l'endurance ;
la résistance physique ;
les capacités motrices ;
l'aptitude à réaliser des efforts en situation opérationnelle.

---

📝 Le concours
L'accès au métier se fait principalement par concours.

Selon le grade visé, les épreuves peuvent comprendre :

des épreuves écrites ;
des épreuves physiques ;
un entretien oral avec un jury.

Après la réussite au concours, le candidat doit ensuite être recruté par un SDIS avant d'effectuer sa formation d'intégration.

---

🚒 Être SPV : un avantage ?
Il n'est pas obligatoire d'être Sapeur-Pompier Volontaire (SPV) pour devenir SPP.

En revanche, une expérience comme SPV constitue souvent un atout : elle permet d'acquérir une expérience opérationnelle, de découvrir le métier et de développer des compétences utiles pour les concours et le recrutement.

---

⚠️ Important
Les concours, les modalités de recrutement et certaines conditions peuvent évoluer.

Avant de préparer un concours ou de déposer une candidature, consultez toujours les informations publiées par les organismes officiels compétents.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s3">Secourisme</button></h2><div id="s3" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder"># 🚑 Le secourisme

Le **secourisme** regroupe l'ensemble des connaissances, des techniques et des comportements permettant de porter assistance à une personne victime d'un accident, d'un malaise ou de toute autre situation d'urgence, en attendant l'arrivée des secours.

L'objectif du secourisme n'est pas de remplacer les professionnels de santé ou les services de secours, mais d'agir de manière adaptée afin de protéger les personnes, d'éviter l'aggravation de la situation et de faciliter la prise en charge par les équipes spécialisées.

---

# 🎯 Les objectifs du secourisme

Le secourisme repose sur plusieurs objectifs essentiels :

* Protéger les personnes présentes.
* Donner rapidement l'alerte aux services compétents.
* Apporter une première assistance dans la limite de sa formation.
* Éviter toute aggravation de l'état de la victime.
* Faciliter le travail des secours.

Chaque minute peut être importante lors d'une urgence.

---

# 🚨 Les principales situations d'urgence

Les secouristes peuvent être confrontés à de nombreuses situations, notamment :

* Les malaises.
* Les accidents de la circulation.
* Les incendies.
* Les chutes.
* Les accidents domestiques.
* Les accidents sportifs.
* Les noyades.
* Les catastrophes naturelles.
* Les accidents industriels.
* Les situations impliquant plusieurs victimes.

Chaque situation est différente et nécessite une analyse adaptée.

---

# ⛑️ Les principes fondamentaux

Avant toute intervention, plusieurs principes doivent être respectés.

### 1. Se protéger

La sécurité du sauveteur est toujours la priorité.

Il ne faut jamais intervenir si la situation présente un danger immédiat pour soi-même ou pour les autres.

---

### 2. Protéger la victime

Lorsque cela est possible et sans se mettre en danger, il faut limiter les risques qui pourraient aggraver la situation.

---

### 3. Donner l'alerte

Les secours doivent être prévenus le plus rapidement possible lorsqu'une situation le nécessite.

Lors d'un appel d'urgence, il est important de rester calme et de répondre précisément aux questions de l'opérateur.

---

### 4. Rassurer

Une victime peut être stressée ou paniquée.

Une attitude calme, respectueuse et rassurante contribue souvent à améliorer la prise en charge en attendant les secours.

---

# 📞 Les numéros d'urgence en France

🚒 **18** : Sapeurs-pompiers.

🚑 **15** : SAMU.

👮 **17** : Police / Gendarmerie.

🇪🇺 **112** : Numéro d'urgence européen.

📱 **114** : Urgences par SMS ou visiophonie pour les personnes sourdes, malentendantes ou ayant des difficultés à parler.

🧒 **119** : Enfance en danger.

Ces numéros doivent être utilisés uniquement en cas de réelle urgence.

---

# 🏥 Les principaux acteurs du secours

En France, plusieurs services travaillent ensemble :

* Les sapeurs-pompiers.
* Le SAMU.
* Les services de police et de gendarmerie.
* Les associations agréées de sécurité civile.
* Les établissements de santé.

La coopération entre ces services permet une prise en charge efficace des victimes.

---

# 🎓 Les formations de secourisme

Plusieurs formations permettent d'apprendre les premiers secours.

Parmi les plus connues :

* **PSC** (Prévention et Secours Civiques).
* **PSE1** (Premiers Secours en Équipe de niveau 1).
* **PSE2** (Premiers Secours en Équipe de niveau 2).
* **SST** (Sauveteur Secouriste du Travail).

Ces formations sont dispensées par des organismes habilités et comprennent une partie pratique indispensable.

---

# ⚠️ Les erreurs à éviter

En situation d'urgence, il est important de ne pas :

❌ Se mettre en danger.

❌ Gêner l'accès des secours.

❌ Diffuser des photos ou vidéos de la victime.

❌ Donner de fausses informations.

❌ Créer un mouvement de panique.

Le calme, le respect et la coopération sont essentiels.

---

# 💙 Pourquoi apprendre le secourisme ?

Apprendre le secourisme permet :

* d'être mieux préparé face à une urgence ;
* de mieux comprendre le fonctionnement des secours ;
* de développer son sens des responsabilités ;
* de contribuer à la protection des autres.

Les gestes techniques, eux, doivent toujours être appris lors d'une formation officielle avec des formateurs qualifiés.

---

> **📌 À retenir :** Le secourisme est accessible à tous. Chacun peut jouer un rôle important dans la chaîne des secours en adoptant les bons réflexes et en faisant appel rapidement aux services d'urgence lorsque la situation l'exige.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s4">Incendie</button></h2><div id="s4" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder"># 🔥 Les incendies

Un **incendie** est un feu qui se développe de manière incontrôlée et qui peut mettre en danger les personnes, les animaux, les biens et l'environnement.

Chaque année, des milliers d'incendies se déclarent en France, aussi bien dans des habitations que dans des entreprises, des véhicules ou des espaces naturels. Les conséquences peuvent être très graves, d'où l'importance de connaître les bons réflexes.

---

# 🔥 Comment un incendie se déclenche-t-il ?

Pour qu'un incendie puisse se développer, trois éléments doivent être réunis. On les appelle le **triangle du feu** :

🪵 **Le combustible** : tout ce qui peut brûler (bois, papier, essence, tissus, plastique, etc.).

🔥 **Le comburant** : généralement l'oxygène présent dans l'air.

🌡️ **L'énergie d'activation** : une source de chaleur comme une flamme, une étincelle, un appareil électrique défectueux ou une forte température.

Si l'un de ces trois éléments disparaît, le feu ne peut plus se maintenir.

---

# 🚒 Les principaux types d'incendies

Les sapeurs-pompiers peuvent intervenir sur différents types d'incendies :

* 🏠 Feux d'habitation.
* 🏢 Feux de bâtiments industriels ou commerciaux.
* 🚗 Feux de véhicules.
* 🌲 Feux de forêt et de végétation.
* 🗑️ Feux de poubelles ou de conteneurs.
* ⚡ Incendies liés à des installations électriques.
* 🚜 Feux agricoles.
* ⛽ Incendies impliquant des produits dangereux.

Chaque type d'incendie présente des risques spécifiques.

---

# ⚠️ Les dangers d'un incendie

Contrairement aux idées reçues, les flammes ne sont pas le seul danger.

Un incendie peut provoquer :

* des fumées toxiques ;
* une baisse de la visibilité ;
* une chaleur extrêmement élevée ;
* des explosions ;
* des effondrements de structures ;
* la propagation rapide du feu.

Dans de nombreux cas, les fumées représentent le principal danger pour les victimes.

---

# 🧯 Les classes de feu

Les incendies sont classés selon le combustible impliqué.

**Classe A** : matériaux solides (bois, papier, carton, tissus...).

**Classe B** : liquides inflammables (essence, alcool, solvants...).

**Classe C** : gaz inflammables (butane, propane, gaz naturel...).

**Classe D** : métaux combustibles (magnésium, sodium, aluminium en poudre...).

**Classe F** : huiles et graisses de cuisson.

Cette classification permet de choisir les moyens d'extinction adaptés.

---

# 🏠 Prévenir les incendies

Quelques gestes simples permettent de réduire les risques :

* Faire vérifier régulièrement les installations électriques.
* Entretenir les appareils de chauffage.
* Ne jamais laisser une cuisson sans surveillance.
* Éviter de surcharger les prises électriques.
* Stocker les produits inflammables correctement.
* Vérifier régulièrement les détecteurs de fumée.

La prévention est la meilleure protection contre les incendies.

---

# 🚨 Que faire en cas d'incendie ?

En cas d'incendie :

* Garder son calme.
* Donner immédiatement l'alerte si nécessaire.
* Évacuer les lieux selon les consignes de sécurité.
* Aider les personnes en difficulté sans se mettre soi-même en danger.
* Suivre les instructions des services de secours.

Il ne faut jamais retourner dans un bâtiment en feu sans y être autorisé.

---

# 🚒 Le rôle des sapeurs-pompiers

Lors d'un incendie, les sapeurs-pompiers assurent notamment :

* le sauvetage des personnes ;
* la lutte contre le feu ;
* la protection des biens ;
* la sécurisation des lieux ;
* la prévention de la propagation de l'incendie.

Ils travaillent en équipe selon des procédures précises afin d'assurer la sécurité de tous.

---

# 📌 À retenir

✔ Un incendie est un feu non maîtrisé.

✔ Le triangle du feu est composé d'un combustible, d'un comburant et d'une source de chaleur.

✔ Les fumées représentent un danger majeur.

✔ La prévention permet de réduire fortement les risques.

✔ En cas d'incendie, la priorité est la protection des personnes et l'alerte des secours.

✔ Les techniques d'extinction et les interventions sont réalisées par des personnels formés et équipés.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s5">Véhicules et Matériels</button></h2><div id="s5" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder"># 🚒 Les véhicules et matériels des sapeurs-pompiers

Les sapeurs-pompiers disposent de nombreux véhicules et équipements adaptés aux différentes interventions qu'ils réalisent chaque jour. Selon la nature de la mission (incendie, secours à personne, accident de la circulation, inondation, feu de forêt, risque chimique, etc.), un ou plusieurs véhicules peuvent être engagés.

Chaque véhicule possède une mission précise et transporte un matériel spécifique permettant aux équipes d'intervenir rapidement et en toute sécurité.

---

# 🚑 Les principaux véhicules

## 🚑 VSAV (Véhicule de Secours et d'Assistance aux Victimes)

Le VSAV est le véhicule le plus utilisé par les sapeurs-pompiers.

Il est principalement engagé pour :

* Les secours à personne.
* Les malaises.
* Les accidents.
* Les transports de victimes lorsque cela est décidé par la régulation médicale.

Il transporte notamment du matériel de premiers secours, d'oxygénothérapie, de surveillance et de protection.

---

## 🚒 FPT (Fourgon Pompe-Tonne)

Le FPT est le principal véhicule de lutte contre les incendies.

Il possède :

* Une réserve d'eau (tonne).
* Une pompe incendie.
* Des tuyaux.
* Des lances.
* Des appareils respiratoires isolants (ARI).
* Des échelles.
* Divers matériels de sauvetage.

---

## 🌲 CCF (Camion Citerne Feux de Forêts)

Le CCF est spécialement conçu pour intervenir sur les incendies de végétation.

Il est adapté aux terrains difficiles et transporte une importante réserve d'eau.

Il est particulièrement utilisé dans les départements exposés aux feux de forêt.

---

## 🚗 VSR (Véhicule de Secours Routier)

Le VSR intervient principalement lors des accidents de la circulation.

Il transporte notamment :

* Des outils de désincarcération.
* Du matériel de calage.
* Du matériel de balisage.
* Des équipements de sécurité.

---

## 🚐 VLCG (Véhicule Léger de Commandement)

Ce véhicule est utilisé par les officiers et les chefs de groupe.

Il permet d'assurer le commandement des opérations lors des interventions importantes.

---

## 🚛 EPA (Échelle Pivotante Automatique)

L'EPA est un véhicule équipé d'une grande échelle.

Elle permet notamment :

* Le sauvetage de personnes.
* L'accès aux étages élevés.
* Certaines opérations techniques.

---

## 🚤 Autres véhicules

Selon les SDIS, on peut également retrouver :

* Véhicules de commandement.
* Véhicules logistiques.
* Véhicules de transport de personnel.
* Véhicules spécialisés en risques chimiques.
* Véhicules spécialisés en risques radiologiques.
* Véhicules de sauvetage-déblaiement.
* Véhicules de soutien sanitaire.
* Embarcations de secours.
* Drones.

---

# 🧰 Les principaux matériels

Les sapeurs-pompiers utilisent quotidiennement un grand nombre d'équipements.

Parmi les plus courants :

* Casque.
* Tenue de protection.
* Gants.
* Bottes de sécurité.
* Appareil Respiratoire Isolant (ARI).
* Tuyaux.
* Lances.
* Dévidoirs.
* Échelles.
* Brancards.
* Défibrillateurs.
* Bouteilles d'oxygène.
* Radios.
* Lampes.
* Extincteurs.
* Matériel de balisage.
* Cordages.
* Matériel de désincarcération.
* Caméras thermiques.
* Détecteurs de gaz.

Chaque matériel possède un rôle précis et fait l'objet d'un contrôle régulier.

---

# 🛠️ L'entretien du matériel

Après chaque intervention, les équipes :

* Nettoient les équipements utilisés.
* Vérifient leur état.
* Remplacent le matériel consommé.
* Désinfectent certains équipements si nécessaire.
* Contrôlent le bon fonctionnement des appareils.

L'objectif est que chaque véhicule soit immédiatement opérationnel pour la prochaine intervention.

---

# 🚨 Pourquoi autant de véhicules ?

Toutes les interventions sont différentes.

Par exemple :

* Un malaise ne nécessite pas les mêmes moyens qu'un feu d'habitation.
* Un accident de la route demande un matériel différent d'un feu de forêt.
* Une intervention impliquant des produits dangereux nécessite des véhicules spécialisés.

C'est pourquoi le centre de traitement de l'alerte (CTA) engage les moyens les plus adaptés à chaque situation.

---

# 📌 À retenir

✔ Les sapeurs-pompiers disposent de nombreux véhicules spécialisés.

✔ Chaque véhicule possède une mission bien définie.

✔ Le matériel est régulièrement contrôlé et entretenu.

✔ Les moyens engagés dépendent toujours de la nature de l'intervention.

✔ Une bonne connaissance du matériel est indispensable pour intervenir efficacement et en sécurité.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s6">Organisation des SDIS</button></h2><div id="s6" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder"># 🏢 L'organisation des SDIS (Services d'Incendie et de Secours)

Les **Services Départementaux d'Incendie et de Secours (SDIS)** sont les organismes publics chargés d'organiser les secours dans chaque département français. Ils assurent le recrutement, la formation, la gestion des personnels, l'entretien des véhicules et du matériel, ainsi que la préparation et la coordination des interventions.

Chaque SDIS est autonome dans son organisation interne, mais tous appliquent les lois et règlements nationaux relatifs à la sécurité civile.

---

# 🇫🇷 Les SDIS en France

La France compte un **SDIS dans la quasi-totalité des départements**. Chaque service est responsable des secours sur son territoire.

Le SDIS gère notamment :

* Les centres de secours.
* Les sapeurs-pompiers professionnels (SPP).
* Les sapeurs-pompiers volontaires (SPV).
* Les personnels administratifs, techniques et spécialisés.
* Les véhicules et les équipements.
* Les formations.
* Les opérations de secours.

Chaque SDIS adapte ses moyens aux caractéristiques de son département (population, relief, risques industriels, feux de forêt, montagne, littoral, etc.).

---

# 🚒 Les missions principales des SDIS

Les SDIS interviennent dans de nombreux domaines :

* Le secours et l'assistance aux personnes.
* La lutte contre les incendies.
* Les accidents de la circulation.
* Les catastrophes naturelles.
* Les inondations.
* Les feux de forêt.
* Les risques chimiques, biologiques ou radiologiques.
* Les opérations diverses (animaux en difficulté, effondrements, reconnaissances, etc.).

Ils participent également à la prévention des risques et à la sensibilisation du public.

---

# 🏠 Les centres de secours

Chaque SDIS possède plusieurs centres répartis sur le territoire afin de garantir une intervention rapide.

On distingue notamment :

* **Centre de Première Intervention (CPI)** : couvre généralement une petite commune ou un secteur limité.
* **Centre de Secours (CS)** : assure les interventions sur un secteur plus important.
* **Centre de Secours Principal (CSP)** : dispose généralement de davantage de personnels, de véhicules et de spécialités.

Chaque centre possède des véhicules adaptés aux risques présents dans son secteur.

---

# ☎️ Le CTA et le CODIS

Le **CTA (Centre de Traitement de l'Alerte)** reçoit les appels d'urgence destinés aux sapeurs-pompiers.

Ses missions sont notamment :

* Réceptionner les appels.
* Analyser la situation.
* Déterminer les moyens nécessaires.
* Déclencher les véhicules adaptés.

Le **CODIS (Centre Opérationnel Départemental d'Incendie et de Secours)** coordonne les opérations à l'échelle départementale.

Il assure notamment :

* Le suivi des interventions.
* La gestion des renforts.
* La coordination des moyens.
* L'appui aux chefs d'intervention.

Dans de nombreux départements, le CTA et le CODIS sont regroupés dans un même centre opérationnel.

---

# 👨‍🚒 Les personnels des SDIS

Les SDIS rassemblent plusieurs catégories de personnels :

### 👨‍🚒 Sapeurs-Pompiers Professionnels (SPP)

Fonctionnaires territoriaux exerçant le métier à temps plein.

### 👨‍🚒 Sapeurs-Pompiers Volontaires (SPV)

Citoyens engagés qui exercent une autre activité en parallèle et participent aux missions de secours selon leurs disponibilités.

### 🛠️ Personnels Administratifs, Techniques et Spécialisés (PATS)

Ils assurent le fonctionnement quotidien des SDIS :

* Ressources humaines.
* Informatique.
* Comptabilité.
* Maintenance.
* Logistique.
* Gestion des bâtiments et du matériel.

Sans eux, les opérations de secours ne pourraient pas être assurées dans de bonnes conditions.

---

# 🎓 La formation

Les SDIS organisent la formation de leurs personnels tout au long de leur carrière.

Les formations portent notamment sur :

* Le secours à personne.
* Les incendies.
* Les risques particuliers.
* Le secours routier.
* Les spécialités.
* Le commandement.
* La sécurité.

La formation continue est indispensable pour maintenir les compétences opérationnelles.

---

# 🚒 Les véhicules et le matériel

Chaque SDIS entretient et renouvelle régulièrement ses véhicules et ses équipements.

Parmi les principaux véhicules :

* VSAV.
* FPT.
* CCF.
* VSR.
* EPA.
* Véhicules de commandement.
* Véhicules spécialisés.

Tout le matériel est vérifié régulièrement afin de garantir son bon fonctionnement.

---

# ⚠️ La prévention

Les SDIS ne font pas qu'intervenir en urgence.

Ils participent aussi à la prévention des risques grâce à :

* Des visites de sécurité.
* Des exercices.
* Des campagnes de sensibilisation.
* Des formations auprès du public.
* Des conseils en matière de sécurité incendie.

Prévenir les risques permet souvent d'éviter les accidents.

---

# 🤝 Les partenaires des SDIS

Lors des interventions, les SDIS travaillent en coordination avec de nombreux acteurs :

* Le SAMU.
* Les forces de police.
* La Gendarmerie nationale.
* Les associations agréées de sécurité civile.
* Les collectivités territoriales.
* Les préfectures.
* Les services techniques.

Cette coopération permet une réponse rapide et adaptée à chaque situation.

---

# 📌 À retenir

✔ Le SDIS organise les secours à l'échelle départementale.

✔ Chaque département possède son propre SDIS.

✔ Le CTA reçoit les appels d'urgence, tandis que le CODIS coordonne les opérations.

✔ Les SDIS regroupent des SPP, des SPV et des personnels administratifs et techniques.

✔ Les formations, la prévention et l'entretien du matériel sont des missions essentielles.

✔ Les SDIS travaillent quotidiennement avec de nombreux partenaires afin d'assurer la sécurité de la population.

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#s7">Préparation Physique</button></h2><div id="s7" class="accordion-collapse collapse" data-bs-parent="#sAcc"><div class="accordion-body"><div class="placeholder"># 💪 Préparation physique

La préparation physique est un élément essentiel pour toute personne souhaitant devenir **Sapeur-Pompier Volontaire (SPV)**, **Sapeur-Pompier Professionnel (SPP)** ou intégrer la **Gendarmerie nationale**.

Les interventions peuvent être longues, exigeantes et parfois réalisées dans des conditions difficiles (chaleur, froid, fumée, terrain accidenté, port d'équipements, stress...). Une bonne condition physique permet d'intervenir plus efficacement, tout en réduisant le risque de blessure.

La préparation physique ne consiste pas uniquement à développer sa force : elle vise également à améliorer l'endurance, la mobilité, la coordination et la résistance mentale.

---

# 🎯 Les objectifs

Une bonne préparation physique permet de :

* Développer son endurance.
* Améliorer sa force musculaire.
* Renforcer son cardio.
* Gagner en explosivité.
* Améliorer sa souplesse.
* Prévenir les blessures.
* Faciliter la récupération.
* Être plus performant lors des sélections et des interventions.

---

# 🏃 Les qualités physiques recherchées

Les métiers des secours demandent plusieurs qualités :

### ❤️ Endurance

Être capable de maintenir un effort sur une longue durée.

Exemples :

* Course à pied.
* Marche rapide.
* Vélo.
* Natation.

---

### 💪 Force

Pouvoir porter du matériel ou déplacer des charges lorsque cela est nécessaire.

Exemples d'exercices :

* Pompes.
* Tractions.
* Squats.
* Fentes.
* Gainage.

---

### ⚡ Explosivité

Permet d'effectuer des efforts rapides et puissants.

Exemples :

* Sprints.
* Sauts.
* Exercices de puissance.

---

### 🤸 Mobilité et souplesse

Une bonne mobilité facilite les mouvements et limite les risques de blessure.

Quelques minutes d'étirements et de mobilité après les séances sont recommandées.

---

### 🧠 Résistance mentale

La préparation physique aide aussi à développer :

* la discipline ;
* la persévérance ;
* la gestion de l'effort ;
* la capacité à rester concentré malgré la fatigue.

---

# 📅 Exemple d'organisation hebdomadaire

Une semaine de préparation peut être organisée de manière équilibrée.

**Lundi :** Cardio (course, vélo ou natation).

**Mardi :** Renforcement musculaire.

**Mercredi :** Repos ou mobilité.

**Jeudi :** Cardio avec changements d'allure.

**Vendredi :** Renforcement musculaire.

**Samedi :** Activité sportive au choix (randonnée, natation, sport collectif, etc.).

**Dimanche :** Repos.

Il est important d'adapter le programme à son niveau et de progresser progressivement.

---

# 🍎 L'alimentation

Une alimentation équilibrée contribue à de meilleures performances.

Quelques conseils :

* Bien s'hydrater.
* Consommer des repas variés.
* Privilégier les fruits et légumes.
* Dormir suffisamment.
* Éviter les excès avant un entraînement.

---

# 😴 Le repos

Les progrès se réalisent également pendant les phases de récupération.

Le manque de sommeil augmente le risque :

* de fatigue ;
* de baisse des performances ;
* de blessure.

Le repos fait donc partie intégrante de l'entraînement.

---

# 📈 La progression

Il est conseillé de suivre régulièrement son évolution.

Par exemple :

* Temps de course.
* Nombre de pompes.
* Nombre de tractions.
* Durée de gainage.
* Distance parcourue.

Cela permet de mesurer ses progrès et de rester motivé.

---

# ⚠️ Les erreurs à éviter

❌ Vouloir progresser trop vite.

❌ Négliger l'échauffement.

❌ Oublier les jours de repos.

❌ S'entraîner malgré une blessure.

❌ Se comparer constamment aux autres.

La régularité est plus efficace que les efforts excessifs.

---

# 🤝 L'importance de la discipline

La préparation physique repose avant tout sur la régularité.

Un entraînement modéré mais constant donnera de meilleurs résultats qu'un entraînement très intense réalisé de manière occasionnelle.

La discipline est une qualité essentielle dans les métiers des secours.

---

# 📌 À retenir

✔ Une bonne condition physique est indispensable pour les métiers des secours.

✔ L'endurance, la force, la mobilité et la résistance mentale sont complémentaires.

✔ L'alimentation, l'hydratation et le sommeil jouent un rôle important.

✔ La progression doit être progressive et adaptée à son niveau.

✔ La régularité est la clé de la réussite.

> **💡 Conseil :** Si ton objectif est de devenir SPV, SPP ou gendarme, commence à t'entraîner plusieurs mois avant les sélections. Une préparation régulière est bien plus efficace qu'un entraînement intensif de dernière minute.

</div></div></div></div>
            </div>`;
    }

    else if (cat === 'cours-sp') {
    html = updateCoursSP();
}

    else if (cat === 'cours-gn') {
    html = updateCoursGN();
}

    else if (cat === 'bibliotheque') {
        html = `
            <h2>📖 Bibliothèque</h2>
            <div class="accordion" id="bibAcc">
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#b1">Liens utiles</button></h2><div id="b1" class="accordion-collapse collapse show" data-bs-parent="#bibAcc"><div class="accordion-body"><div class="placeholder">🔗 LIENS UTILES — Ressources et informations
---

🎯 Objectif du salon
Ce salon regroupe des liens utiles permettant aux membres d'approfondir leurs connaissances, préparer des concours et découvrir les institutions de sécurité et de défense.

⚠️ Privilégiez toujours les sources officielles pour obtenir des informations fiables.

---

🚒 Sapeurs-pompiers
🚨 Informations générales
Site officiel des sapeurs-pompiers de France :

➡️ https://www.pompiers.fr/

Permet de découvrir :

le métier de sapeur-pompier ;
les missions ;
l'organisation ;
les actualités.

---
Pompiers
axome
Sapeurs-Pompiers de France - Accueil - Pompiers
Site national des Sapeurs-Pompiers de France
Sapeurs-Pompiers de France - Accueil - Pompiers
🇫🇷 Gendarmerie nationale
🎖️ Recrutement et informations
Site officiel :

➡️ https://www.gendarmerie.interieur.gouv.fr/

Permet de retrouver :

les métiers ;
les recrutements ;
les missions ;
l'actualité de la Gendarmerie.

---

🎖️ Armées françaises
🪖 Recrutement militaire
Site officiel :

➡️ https://www.sengager.fr/

Permet de découvrir :

les métiers militaires ;
les formations ;
les conditions d'engagement ;
les recrutements.

---

🏛️ Ministère des Armées
Site officiel :

➡️ https://www.defense.gouv.fr/

Informations sur :

les missions des armées ;
les opérations ;
l'organisation militaire.

---

📚 Préparation aux concours
📝 Culture générale
Ressources utiles pour travailler :

histoire ;
institutions françaises ;
actualité ;
expression écrite.

---

🧠 Tests psychotechniques
S'entraîner sur :

logique ;
mémoire ;
concentration ;
raisonnement.

---

🏃 Préparation physique
Ressources pour améliorer :

endurance ;
force ;
mobilité ;
récupération.

---

📰 Actualités sécurité et défense
Suivre :

les nouveautés des institutions ;
les opérations ;
les évolutions des métiers.

Toujours vérifier les informations avec des sources officielles.

---

📖 Documentation personnelle
Conseils :

✅ Lire régulièrement.
✅ Prendre des notes.
✅ Se renseigner sur le métier visé.
✅ Garder une veille sur les concours.

---

📌 À retenir
✔ Les sources officielles sont prioritaires.

✔ Se préparer demande de la régularité.

✔ La connaissance du métier est essentielle.

✔ La curiosité est une qualité importante dans les métiers de sécurité.

---

⭐ Liens rapides
🚒 Pompiers : https://www.pompiers.fr/

🇫🇷 Gendarmerie : https://www.gendarmerie.interieur.gouv.fr/

🎖️ Armées : https://www.sengager.fr/

🏛️ Ministère des Armées : https://www.defense.gouv.fr/

---

</div></div></div></div>
                <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#b2">textes officiels</button></h2><div id="b2" class="accordion-collapse collapse" data-bs-parent="#bibAcc"><div class="accordion-body"><div class="placeholder">📜 TEXTES OFFICIELS — Lois et références
---

🎯 Objectif du salon
Ce salon regroupe les principaux textes officiels permettant de mieux comprendre le fonctionnement des institutions de sécurité et de défense.

Ces documents permettent d'étudier :

les lois françaises ;
les règles professionnelles ;
les droits et devoirs ;
l'organisation des services.

⚠️ Les textes officiels peuvent évoluer. Toujours vérifier les versions à jour sur les sites gouvernementaux.

---

⚖️ 1️⃣ Les grands codes français
---

📘 Code de la sécurité intérieure
Le Code de la sécurité intérieure regroupe les règles concernant notamment :

la sécurité publique ;
la sécurité civile ;
certaines missions des forces de sécurité.

Il est une référence importante pour comprendre l'organisation de la sécurité en France.

🔗 Consultation :
https://www.legifrance.gouv.fr/

---

📕 Code pénal
Le Code pénal définit :

les infractions ;
les crimes et délits ;
les sanctions ;
les responsabilités.

Il est essentiel pour comprendre le fonctionnement de la justice.

🔗 Consultation :
https://www.legifrance.gouv.fr/

---

📗 Code de procédure pénale
Il présente les règles concernant :

les enquêtes ;
les procédures judiciaires ;
les pouvoirs des enquêteurs ;
le déroulement de la justice pénale.

---

🎖️ 2️⃣ Textes liés à la Gendarmerie
À connaître :

statut militaire ;
obligations des militaires ;
règles de déontologie ;
organisation de la Gendarmerie nationale.

Ces textes permettent de comprendre les droits et devoirs d'un gendarme.

---

🚒 3️⃣ Textes liés aux sapeurs-pompiers
Documents importants :

organisation de la sécurité civile ;
missions des services d'incendie et de secours ;
règles professionnelles ;
devoirs des sapeurs-pompiers.

---
🪖 4️⃣ Textes liés aux militaires
Références importantes :

Code de la défense
Il encadre notamment :

l'organisation des forces armées ;
les règles militaires ;
les missions de défense.

---

Statut général des militaires
Il définit :

les droits ;
les obligations ;
les responsabilités ;
les règles liées à l'engagement militaire.

---

🧑‍⚖️ 5️⃣ Déontologie et comportement
Les professionnels de la sécurité doivent respecter des principes essentiels :

impartialité ;
respect des personnes ;
exemplarité ;
professionnalisme.

La déontologie permet de garantir une relation de confiance avec la population.

---

📚 6️⃣ Comment utiliser ces textes ?
Pour bien les étudier :

✅ Lire les grandes parties avant les détails.
✅ Prendre des notes.
✅ Retenir les principes importants.
✅ Faire des fiches de révision.
✅ Relier les textes aux situations concrètes.

---

📝 Méthode de révision
Exemple de fiche :

Nom du texte :
➡️

À quoi sert-il ?
➡️

Points importants :
➡️

Mots-clés :
➡️

Questions possibles au concours :
➡️

---

📌 À retenir
✔ Les textes officiels encadrent les métiers de sécurité et de défense.

✔ Ils définissent les droits et devoirs des professionnels.

✔ Connaître les bases juridiques est important pour les concours.

✔ Les textes doivent toujours être consultés dans leur version actuelle.

---

⭐ Sources principales
📜 Légifrance — Accès aux textes officiels :
https://www.legifrance.gouv.fr/

🏛️ Service-Public :
https://www.service-public.fr/

🎖️ Ministère des Armées :
https://www.defense.gouv.fr/

🚔 Gendarmerie nationale :
https://www.gendarmerie.interieur.gouv.fr/

🚒 Sapeurs-pompiers de France :
https://www.pompiers.fr/

---

</div></div></div></div>
            </div>`;
    }

    mainContent.innerHTML = html;
}

// Progression (inchangée)
function showProgression() { /* même code que avant */ 
    // ... (garde le code de progression des entraînements)
    alert("Page Progression des Entraînements (avec sauvegarde locale)");
}

// Lancement
showHome();



function showHome() {
    mainContent.innerHTML = `
        <div class="hero-home">
            <h1 class="display-4 fw-bold">Académie de la Sécurité</h1>
            <p class="lead fs-4">Ton espace complet de préparation aux concours Armée, Gendarmerie & Sapeurs-Pompiers</p>
            <p class="mt-4">Choisis ta catégorie dans le menu du haut</p>
        </div>
        
        <div class="row text-center mt-5">
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h3>🏛️ Armée</h3>
                        <p>Conditions, infos & préparations</p>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h3>🚔 Gendarmerie</h3>
                        <p>Concours & préparation</p>
                    </div>
                </div>
            </div>
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h3>🚒 Sapeurs-Pompiers</h3>
                        <p>Cours complets + préparation</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}



// ==================== AJOUT POUR AVOIR LES VRAIS TITRES ====================

function updateCoursSP() {
    let html = `<h2>📚 Cours SP</h2><div class="accordion" id="spAcc">`;
    const titres = [
        "Découverte du métier de Sapeur-Pompier",
        "L'organisation des secours en France",
        "Les grades des Sapeurs-Pompiers",
        "Les véhicules des Sapeurs-Pompiers",
        "Les équipements des Sapeurs-Pompiers",
        "Le Secours d'Urgence aux Personnes (SUAP)",
        "Les Incendies",
        "Les Opérations Diverses (OD)",
        "Les risques particuliers (NRBC, électriques et technologiques)",
        "Les Transmissions et les Communications",
        "Les valeurs et le comportement du Sapeur-Pompier",
        "Réussir son recrutement de Sapeur-Pompier (SPV & SPP)",
        "Les épreuves sportives (SPV & SPP)",
        "Les grades des Sapeurs-Pompiers en détail",
        "Les formations chez les Sapeurs-Pompiers",
        "Le matériel du VSAV",
        "Le FPT (Fourgon Pompe-Tonne)",
        "Les Équipements de Protection Individuelle (EPI)",
        "Le centre de secours et la vie en caserne",
        "Une journée dans la peau d'un Sapeur-Pompier",
        "Les concours et le recrutement des Sapeurs-Pompiers Professionnels (SPP)",
        "Les spécialités des Sapeurs-Pompiers",
        "Les principes des premiers secours"
    ];

    titres.forEach((titre, i) => {
        let num = i + 1;
        html += `
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#sp${num}">
                        Cours ${num} - ${titre}
                    </button>
                </h2>
                <div id="sp${num}" class="accordion-collapse collapse" data-bs-parent="#spAcc">
                    <div class="accordion-body">
                        <a href="cours-sp/cours-sp-${num}.txt" class="btn btn-primary mb-3" download>Télécharger Cours ${num}</a>
                        <div class="placeholder">Fiche de cours SP à télécharger

</div>
                    </div>
                </div>
            </div>`;
    });
    html += `</div>`;
    return html;
}

function updateCoursGN() {
    let html = `<h2>📚 Cours GN</h2><div class="accordion" id="gnAcc">`;
    const titres = [
        "Découverte de la Gendarmerie nationale",
        "Les grades de la Gendarmerie nationale",
        "Les différentes unités de la Gendarmerie nationale",
        "Les missions de la Gendarmerie nationale",
        "Les véhicules de la Gendarmerie nationale",
        "Les équipements du gendarme",
        "La vie en brigade de Gendarmerie",
        "Les interventions de la Gendarmerie nationale",
        "Les bases du droit pour un gendarme",
        "Les enquêtes judiciaires en Gendarmerie",
        "La communication du gendarme",
        "Le recrutement en Gendarmerie nationale",
        "Les écoles de Gendarmerie",
        "La préparation physique du gendarme",
        "La gestion du stress et la préparation mentale",
        "Les valeurs militaires de la Gendarmerie",
        "Les contrôles routiers en Gendarmerie",
        "Les bases du droit pour un gendarme",
        "Les enquêtes judiciaires en Gendarmerie",
        "La communication du gendarme",
        "Le recrutement en Gendarmerie nationale",
        "Les écoles de Gendarmerie",
        "Les principes des premiers secours"
    ];

    titres.forEach((titre, i) => {
        let num = i + 1;
        html += `
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#gn${num}">
                        Cours ${num} - ${titre}
                    </button>
                </h2>
                <div id="gn${num}" class="accordion-collapse collapse" data-bs-parent="#gnAcc">
                    <div class="accordion-body">
                        <a href="cours-gn/cours-gn-${num}.txt" class="btn btn-primary mb-3" download>Télécharger Cours ${num}</a>
                        <div class="placeholder">Fiches de cours GN à télécharger

</div>
                    </div>
                </div>
            </div>`;
    });
    html += `</div>`;
    return html;
}