// Révisions 4ème — Données pédagogiques complètes (Programme officiel Cycle 4 / 4ème — Édition enrichie SVT)
window.APP_DATA = {
  "matieres": [
    {
      "id": "maths",
      "nom": "Mathématiques",
      "emoji": "📐",
      "couleur": "indigo",
      "description": "Relatifs, fractions, puissances, calcul littéral, Pythagore, Thalès, cosinus, stats et probas."
    },
    {
      "id": "francais",
      "nom": "Français",
      "emoji": "📚",
      "couleur": "rose",
      "description": "Poésie lyrique, nouvelle réaliste, récit fantastique, syntaxe, voix passive et accords."
    },
    {
      "id": "histoire_geo",
      "nom": "Histoire-Géo & EMC",
      "emoji": "🌍",
      "couleur": "amber",
      "description": "Lumières, Révolution française, XIXe siècle, urbanisation, mers et océans, justice et libertés."
    },
    {
      "id": "physique",
      "nom": "Physique-Chimie",
      "emoji": "⚗️",
      "couleur": "cyan",
      "description": "Atomes, combustions, masse volumique, loi d'Ohm, circuits électriques, vitesse, lumière et son."
    },
    {
      "id": "svt",
      "nom": "SVT",
      "emoji": "🧬",
      "couleur": "emerald",
      "description": "Volcans, séismes, tectonique des plaques, climat, nutrition, système nerveux, reproduction, génétique & immunité."
    },
    {
      "id": "anglais",
      "nom": "Anglais (A2+/B1)",
      "emoji": "🇬🇧",
      "couleur": "violet",
      "description": "Prétérit simple vs Be+V-ing, Present Perfect, comparatifs, futur, modaux et expression écrite."
    }
  ],
  "fiches": [
    {
      "id": "m1",
      "matiere": "maths",
      "titre": "Nombres relatifs, fractions & puissances de 10",
      "duree": "12 min",
      "resume": "Maîtriser la règle des signes, les opérations sur les fractions et l'écriture scientifique.",
      "sections": [
        {
          "sousTitre": "1. Multiplication et division de nombres relatifs",
          "contenu": "Pour multiplier ou diviser deux nombres relatifs, on applique la règle des signes puis on calcule avec les distances à zéro.\n• Deux signes identiques donnent un résultat **positif** : $(+) \\times (+) = (+)$ et $(-) \\times (-) = (+)$.\n• Deux signes contraires donnent un résultat **négatif** : $(+) \\times (-) = (-)$.\n• Dans un produit de plusieurs facteurs non nuls, le résultat est positif s'il y a un nombre **pair** de facteurs négatifs, négatif s'il y en a un nombre **impair**.\n\n**Exemples :** $(-7) \\times (-4) = +28$ ; $(-36) \\div 9 = -4$ ; $(-2) \\times 5 \\times (-3) \\times (-1) = -30$ (3 facteurs négatifs = impair)."
        },
        {
          "sousTitre": "2. Opérations sur les fractions",
          "contenu": "• **Addition / Soustraction** : mettre d'abord au **même dénominateur**.\n$$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$$\nExemple : $\\frac{5}{6} - \\frac{3}{4} = \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12}$.\n• **Multiplication** : multiplier numérateurs entre eux et dénominateurs entre eux (simplifier avant si possible !).\n$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$\n• **Division** : diviser par un nombre non nul revient à multiplier par son **inverse**.\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$\nExemple : $\\frac{4}{5} \\div \\frac{2}{15} = \\frac{4}{5} \\times \\frac{15}{2} = \\frac{60}{10} = 6$."
        },
        {
          "sousTitre": "3. Puissances et écriture scientifique",
          "contenu": "Pour $a \\neq 0$ et $n, m$ entiers relatifs :\n$$a^n \\times a^m = a^{n+m} \\qquad \\frac{a^n}{a^m} = a^{n-m} \\qquad (a^n)^m = a^{n \\times m} \\qquad a^{-n} = \\frac{1}{a^n}$$\nL'**écriture scientifique** d'un nombre décimal positif est de la forme $a \\times 10^n$, avec $1 \\le a < 10$ et $n \\in \\mathbb{Z}$.\n**Exemples :**\n• $340\\,000 = 3{,}4 \\times 10^5$\n• $0{,}000\\,72 = 7{,}2 \\times 10^{-4}$"
        }
      ],
      "aRetenir": [
        "$(-) \\times (-) = (+)$ uniquement en multiplication/division ; pour additionner deux négatifs : $(-5) + (-3) = -8$.",
        "Diviser par $\\frac{c}{d}$, c'est multiplier par $\\frac{d}{c}$.",
        "En écriture scientifique $a \\times 10^n$, la mantisse $a$ a toujours un seul chiffre non nul avant la virgule ($1 \\le a < 10$).",
        "Priorités opératoires : parenthèses → puissances → multiplications/divisions → additions/soustractions."
      ],
      "pieges": [
        "Ne pas confondre $(-3)^2 = (-3) \\times (-3) = 9$ et $-3^2 = -(3 \\times 3) = -9$.",
        "Ne jamais additionner les dénominateurs : $\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$ !",
        "Vérifier le signe de l'exposant : un très petit nombre ($0{,}005$) a toujours un exposant négatif ($5 \\times 10^{-3}$)."
      ],
      "objectifs": [
        "Appliquer la règle des signes sur des produits et quotients de relatifs.",
        "Additionner, soustraire, multiplier et diviser des fractions.",
        "Passer d'un nombre décimal à son écriture scientifique."
      ],
      "miniQuiz": [
        {
          "q": "Que vaut $(-2)^3$ ?",
          "choix": [
            "6",
            "-6",
            "-8",
            "8"
          ],
          "rep": 2,
          "exp": "$(-2) \\times (-2) \\times (-2) = -8$ (3 facteurs négatifs = résultat négatif)."
        },
        {
          "q": "Quelle est l'écriture scientifique de $0{,}052$ ?",
          "choix": [
            "$52 \\times 10^{-3}$",
            "$5{,}2 \\times 10^{-2}$",
            "$0{,}52 \\times 10^{-1}$",
            "$5{,}2 \\times 10^{2}$"
          ],
          "rep": 1,
          "exp": "La mantisse doit vérifier $1 \\le a < 10$, donc $5{,}2 \\times 10^{-2}$."
        }
      ]
    },
    {
      "id": "m2",
      "matiere": "maths",
      "titre": "Calcul littéral, distributivité & équations",
      "duree": "14 min",
      "resume": "Développer, réduire, factoriser des expressions et résoudre des équations du premier degré.",
      "sections": [
        {
          "sousTitre": "1. Simple et double distributivité",
          "contenu": "• **Simple distributivité** : $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.\n• **Double distributivité** :\n$$(a + b)(c + d) = ac + ad + bc + bd$$\n**Exemple :**\n$(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$.\n\n• **Suppression des parenthèses** : devant un signe « $-$ », on change tous les signes à l'intérieur :\n$4x - (2x - 7) = 4x - 2x + 7 = 2x + 7$."
        },
        {
          "sousTitre": "2. Factorisation simple",
          "contenu": "Factoriser, c'est transformer une somme en un produit en repérant un **facteur commun** :\n$$ka + kb = k(a + b)$$\n**Exemples :**\n• $15x - 10 = 5(3x - 2)$\n• $6x^2 + 9x = 3x(2x + 3)$"
        },
        {
          "sousTitre": "3. Résoudre une équation du 1er degré",
          "contenu": "On cherche toutes les valeurs de $x$ qui vérifient l'égalité. On peut additionner/soustraire un même nombre aux deux membres, ou multiplier/diviser les deux membres par un même nombre **non nul**.\n\n**Méthode sur** $5x - 7 = 2x + 8$ :\n1. Regrouper les termes en $x$ à gauche : $5x - 2x - 7 = 8 \\Rightarrow 3x - 7 = 8$.\n2. Regrouper les constantes à droite : $3x = 8 + 7 \\Rightarrow 3x = 15$.\n3. Isoler $x$ : $x = \\frac{15}{3} = 5$.\n4. **Vérifier** : $5(5)-7 = 18$ et $2(5)+8 = 18$. C'est juste !"
        }
      ],
      "aRetenir": [
        "On ne regroupe que les termes de même nature : les $x^2$ avec les $x^2$, les $x$ avec les $x$, les nombres avec les nombres.",
        "Toute opération faite à gauche d'une équation doit être faite à droite.",
        "Toujours terminer la résolution d'une équation par une vérification mentale dans l'énoncé."
      ],
      "pieges": [
        "$x + x = 2x$, mais $x \\times x = x^2$.",
        "Dans $-(x - 4)$, le signe « $-$ » agit sur le $x$ **et** sur le $-4$ : on obtient $-x + 4$.",
        "Pour résoudre $3x = 12$, on divise par $3$ (on ne soustrait pas $3$ !)."
      ],
      "objectifs": [
        "Développer et réduire avec la simple et la double distributivité.",
        "Factoriser une expression en repérant un facteur commun.",
        "Résoudre et vérifier une équation du premier degré."
      ],
      "miniQuiz": [
        {
          "q": "Réduis $5x - (3x - 2)$ :",
          "choix": [
            "$2x - 2$",
            "$2x + 2$",
            "$8x - 2$",
            "$8x + 2$"
          ],
          "rep": 1,
          "exp": "Le signe « $-$ » inverse tous les signes dans la parenthèse : $5x - 3x + 2 = 2x + 2$."
        },
        {
          "q": "Factorise $8x + 12$ :",
          "choix": [
            "$4(2x + 3)$",
            "$4(2x + 12)$",
            "$2(4x + 10)$",
            "$8(x + 4)$"
          ],
          "rep": 0,
          "exp": "Le plus grand facteur commun est $4$ : $4(2x + 3)$."
        }
      ]
    },
    {
      "id": "m3",
      "matiere": "maths",
      "titre": "Théorème de Pythagore & Cosinus",
      "duree": "15 min",
      "resume": "Calculer des longueurs et des angles, et démontrer qu'un triangle est rectangle (ou non).",
      "sections": [
        {
          "sousTitre": "1. Théorème direct de Pythagore (calculer une longueur)",
          "contenu": "Si un triangle $ABC$ est **rectangle en $A$**, alors le carré de l'hypoténuse $[BC]$ (le côté opposé à l'angle droit, le plus grand) est égal à la somme des carrés des deux autres côtés :\n$$BC^2 = AB^2 + AC^2$$\n**Exemple (calcul de l'hypoténuse)** : $AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$.\n$BC^2 = 6^2 + 8^2 = 36 + 64 = 100 \\Rightarrow BC = \\sqrt{100} = 10\\text{ cm}$.\n**Exemple (calcul d'un côté de l'angle droit)** : si $BC = 13$ et $AB = 5$, alors $AC^2 = BC^2 - AB^2 = 169 - 25 = 144 \\Rightarrow AC = 12\\text{ cm}$."
        },
        {
          "sousTitre": "2. Réciproque et contraposée (prouver rectangle ou non)",
          "contenu": "On repère d'abord le **plus grand côté** (notons-le $[BC]$).\nOn calcule **séparément** $BC^2$ et $AB^2 + AC^2$ :\n• Si $BC^2 = AB^2 + AC^2$, d'après la **réciproque** du théorème de Pythagore, le triangle $ABC$ **est rectangle en $A$**.\n• Si $BC^2 \\neq AB^2 + AC^2$, d'après la **contraposée** du théorème de Pythagore, le triangle $ABC$ **n'est pas rectangle**."
        },
        {
          "sousTitre": "3. Cosinus d'un angle aigu",
          "contenu": "Dans un triangle rectangle, pour un angle aigu $\\widehat{B}$ :\n$$\\cos(\\widehat{B}) = \\frac{\\text{côté adjacent à } \\widehat{B}}{\\text{hypoténuse}}$$\nLe cosinus est toujours compris entre $0$ et $1$.\n• Calculer un angle : utiliser la touche `arccos` (ou `cos⁻¹`) de la calculatrice en mode **degrés**.\n• Calculer une longueur : $\\text{adj} = \\text{hyp} \\times \\cos(\\widehat{B})$ ou $\\text{hyp} = \\frac{\\text{adj}}{\\cos(\\widehat{B})}$."
        }
      ],
      "aRetenir": [
        "Toujours citer la condition « dans le triangle ... rectangle en ... » avant d'écrire l'égalité de Pythagore ou le cosinus.",
        "Pour la réciproque, calculer les deux membres **séparément** : ne jamais écrire l'égalité avant de l'avoir prouvée !",
        "Vérifier que la calculatrice est bien en mode **DEG** (et non RAD) pour le cosinus."
      ],
      "pieges": [
        "Oublier de prendre la racine carrée à la fin ($BC = \\sqrt{100} = 10$, et non $BC = 100$).",
        "Ne pas se tromper de soustraction pour un côté de l'angle droit : toujours $\\text{hypoténuse}^2 - \\text{autre côté}^2$.",
        "Confondre côté **adjacent** (qui touche l'angle aigu) et côté **opposé**."
      ],
      "objectifs": [
        "Calculer une longueur manquante dans un triangle rectangle avec Pythagore.",
        "Démontrer qu'un triangle est rectangle (ou non) avec la réciproque / contraposée.",
        "Calculer un angle ou un côté avec le cosinus."
      ],
      "miniQuiz": [
        {
          "q": "Dans $ABC$ rectangle en $A$, $BC = 10$ et $AB = 6$. Combien vaut $AC$ ?",
          "choix": [
            "4",
            "8",
            "16",
            "$\\sqrt{136}$"
          ],
          "rep": 1,
          "exp": "$AC^2 = 10^2 - 6^2 = 100 - 36 = 64$, donc $AC = 8$."
        },
        {
          "q": "Quelle est la valeur maximale du cosinus d'un angle aigu ?",
          "choix": [
            "0,5",
            "1",
            "90",
            "2"
          ],
          "rep": 1,
          "exp": "Dans un triangle rectangle, l'adjacent est toujours inférieur à l'hypoténuse, donc $0 < \\cos(\\alpha) < 1$."
        }
      ]
    },
    {
      "id": "m4",
      "matiere": "maths",
      "titre": "Thalès, proportionnalité, vitesses & stats/probas",
      "duree": "14 min",
      "resume": "Triangles semblables, configuration de Thalès, vitesse moyenne, médiane et probabilités.",
      "sections": [
        {
          "sousTitre": "1. Configuration de Thalès (emboîtée)",
          "contenu": "Si $M \\in [AB]$, $N \\in [AC]$ et si les droites **$(MN)$ et $(BC)$ sont parallèles**, alors les triangles $AMN$ et $ABC$ ont des côtés proportionnels :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$\nOn utilise ensuite le **produit en croix** pour trouver la longueur manquante.\n**Condition indispensable :** citer le parallélisme $(MN) \\parallel (BC)$ et l'alignement des points."
        },
        {
          "sousTitre": "2. Proportionnalité, pourcentages & vitesses",
          "contenu": "• **Vitesse moyenne** : $v = \\frac{d}{t}$, donc $d = v \\times t$ et $t = \\frac{d}{v}$.\nConversion clé : $1\\text{ m/s} = 3{,}6\\text{ km/h}$ (pour passer de km/h à m/s, on divise par $3{,}6$).\n• **Pourcentage** : augmenter de $t\\%$ revient à multiplier par $1 + \\frac{t}{100}$ ; diminuer de $t\\%$ revient à multiplier par $1 - \\frac{t}{100}$."
        },
        {
          "sousTitre": "3. Statistiques & probabilités",
          "contenu": "• **Moyenne** : somme des valeurs divisée par l'effectif total.\n• **Médiane** : après avoir rangé la série dans l'**ordre croissant**, valeur qui partage la série en deux groupes de même effectif (si $N$ pair, moyenne des deux valeurs centrales).\n• **Étendue** : $\\text{max} - \\text{min}$.\n• **Probabilité (équiprobabilité)** : $P(A) = \\frac{\\text{nombre d'issues favorables}}{\\text{nombre total d'issues}}$, toujours entre $0$ et $1$. La somme des probabilités vaut $1$."
        }
      ],
      "aRetenir": [
        "Dans Thalès, mettre tous les côtés du **petit triangle** au numérateur et ceux du **grand triangle** au dénominateur (ou l'inverse, de façon cohérente).",
        "Toujours ranger les données dans l'ordre croissant avant de chercher la médiane !",
        "1 h 30 min = $1{,}5\\text{ h}$ (et non $1{,}30\\text{ h}$)."
      ],
      "pieges": [
        "Écrire $\\frac{AM}{MB}$ au lieu de $\\frac{AM}{AB}$ dans la formule de Thalès.",
        "Oublier de convertir les minutes en heures décimales : $15\\text{ min} = 0{,}25\\text{ h}$, $45\\text{ min} = 0{,}75\\text{ h}$.",
        "Croire qu'une probabilité peut être supérieure à $1$ ou négative."
      ],
      "objectifs": [
        "Écrire et utiliser l'égalité des quotients dans une configuration de Thalès.",
        "Calculer des vitesses moyennes et convertir des durées et km/h ↔ m/s.",
        "Déterminer moyenne, médiane, étendue et probabilités simples."
      ],
      "miniQuiz": [
        {
          "q": "Convertis 1 h 15 min en heure décimale :",
          "choix": [
            "1,15 h",
            "1,25 h",
            "1,5 h",
            "1,75 h"
          ],
          "rep": 1,
          "exp": "$15 / 60 = 0{,}25$, donc $1\\text{ h }15\\text{ min} = 1{,}25\\text{ h}$."
        },
        {
          "q": "Dans la série 4 ; 12 ; 7 ; 9 ; 20, quelle est la médiane ?",
          "choix": [
            "7",
            "9",
            "10,4",
            "12"
          ],
          "rep": 1,
          "exp": "Rangée : 4 ; 7 ; **9** ; 12 ; 20 → valeur centrale = **9**."
        }
      ]
    },
    {
      "id": "f1",
      "matiere": "francais",
      "titre": "Dire l'amour : poésie lyrique & figures de style",
      "duree": "11 min",
      "resume": "Reconnaître les caractéristiques du lyrisme, la versification et les principales figures de style.",
      "sections": [
        {
          "sousTitre": "1. Le registre lyrique",
          "contenu": "La poésie lyrique exprime des **sentiments personnels** (amour, joie, nostalgie, souffrance, regret du temps qui passe). Indices clés :\n• Présence de la 1re personne (**je, me, moi, mon**) et parfois du destinataire (**tu, vous**).\n• Champ lexical des sentiments, du cœur, de la nature (souvent miroir des émotions).\n• Exclamations, interjections (« Ô ! », « Hélas ! »), rythme musical."
        },
        {
          "sousTitre": "2. Repères de versification",
          "contenu": "• **Mètres courants** : alexandrin (**12** syllabes), décasyllabe (**10**), octosyllabe (**8**).\n• **Règle du « e » muet** : il se prononce devant une **consonne** (ou un « h » aspiré), mais s'élide devant une **voyelle** ou en fin de vers.\n• **Rimes** : plates (**AABB**), croisées (**ABAB**), embrassées (**ABBA**).\n• **Sonnet** : poème à forme fixe de **14 vers** (2 quatrains + 2 tercets)."
        },
        {
          "sousTitre": "3. Figures de style indispensables",
          "contenu": "• **Comparaison** : rapproche deux éléments avec un outil de comparaison (*comme, tel, semblable à*).\n• **Métaphore** : comparaison **sans outil** (« Ma vie est un fleuve »).\n• **Personnification** : attribue des traits humains à un objet/nature (« Le vent gémit »).\n• **Hyperbole** : exagération forte (« Je meurs de soif »).\n• **Anaphore** : répétition d'un mot/groupe en début de vers ou de phrase.\n• **Antithèse** : rapproche deux mots de sens opposés (« La nuit éclaire le jour »)."
        }
      ],
      "aRetenir": [
        "Pour analyser une figure de style : 1) la nommer, 2) citer le texte entre guillemets, 3) expliquer l'effet produit.",
        "La rime riche a 3 sons communs ou plus ; suffisante = 2 ; pauvre = 1.",
        "Le registre lyrique s'appuie sur la musicalité (assonances = voyelles, allitérations = consonnes)."
      ],
      "pieges": [
        "Ne jamais compter le « e » final d'un vers dans le nombre de syllabes.",
        "Ne pas confondre **métaphore** (sans outil) et **comparaison** (avec « comme », « pareil à »…)."
      ],
      "objectifs": [
        "Repérer les indices du registre lyrique dans un poème.",
        "Compter les syllabes d'un vers et identifier le schéma des rimes.",
        "Nommer et expliquer l'effet des figures de style majeures."
      ],
      "miniQuiz": [
        {
          "q": "Combien de syllabes compte un décasyllabe ?",
          "choix": [
            "8",
            "10",
            "12",
            "14"
          ],
          "rep": 1,
          "exp": "Déca = 10 syllabes (octosyllabe = 8, alexandrin = 12)."
        },
        {
          "q": "« La mer en colère hurle. » Quelle figure de style ?",
          "choix": [
            "Antithèse",
            "Personnification",
            "Anaphore",
            "Litote"
          ],
          "rep": 1,
          "exp": "On prête des comportements humains (colère, hurler) à la mer : **personnification**."
        }
      ]
    },
    {
      "id": "f2",
      "matiere": "francais",
      "titre": "Individu et société : la nouvelle réaliste & le portrait",
      "duree": "12 min",
      "resume": "Comprendre les codes du réalisme au XIXe siècle (Maupassant, Balzac) et l'art du portrait.",
      "sections": [
        {
          "sousTitre": "1. Caractéristiques du réalisme (XIXe siècle)",
          "contenu": "Né en réaction au romantisme, le réalisme cherche à décrire la **société réelle** telle qu'elle est, sans l'idéaliser (classes populaires, bourgeoisie, argent, inégalités).\n• Ancrage spatio-temporel précis (lieux vrais, dates, noms réalistes).\n• Description détaillée des décors, des métiers, des vêtements.\n• Personnages ordinaires confrontés aux dures réalités sociales (ex. *La Parure*, *Aux champs* de Maupassant)."
        },
        {
          "sousTitre": "2. La nouvelle réaliste et sa chute",
          "contenu": "Une **nouvelle** est un récit court, centré sur un seul événement, avec peu de personnages. Elle se termine souvent par une **chute** : une fin brusque et surprenante qui remet en perspective tout le récit (ex. dans *La Parure*, Mme Loisel découvre après 10 ans de misère que le collier perdu était faux)."
        },
        {
          "sousTitre": "3. Points de vue narratifs & portrait",
          "contenu": "• **Omniscient** : le narrateur sait tout (pensées, passé, avenir de tous).\n• **Interne** : on perçoit l'histoire à travers les yeux et les pensées d'un seul personnage.\n• **Externe** : caméra neutre qui observe uniquement gestes et paroles visibles.\n• **Portrait** : mêle portrait **physique** et portrait **moral** (caractère), souvent **mélioratif** (valorisant) ou **péjoratif** (dévalorisant)."
        }
      ],
      "aRetenir": [
        "Les temps dominants du récit réaliste au passé sont l'**imparfait** (description, actions d'arrière-plan) et le **passé simple** (actions principales soudaines).",
        "Identifier la chute d'une nouvelle permet d'en dégager la critique sociale ou morale."
      ],
      "pieges": [
        "Ne pas confondre **auteur** (la personne réelle, ex. Maupassant) et **narrateur** (la voix qui raconte l'histoire)."
      ],
      "objectifs": [
        "Identifier les marques du réalisme dans un récit du XIXe siècle.",
        "Expliquer le rôle de la chute dans une nouvelle réaliste.",
        "Distinguer les trois points de vue narratifs."
      ],
      "miniQuiz": [
        {
          "q": "Dans un récit réaliste au passé, quel temps sert aux descriptions et habitudes ?",
          "choix": [
            "Passé simple",
            "Imparfait",
            "Futur",
            "Impératif"
          ],
          "rep": 1,
          "exp": "L'**imparfait** pose le décor et les actions d'arrière-plan."
        },
        {
          "q": "Quel point de vue suit les pensées d'un seul personnage ?",
          "choix": [
            "Externe",
            "Interne",
            "Omniscient",
            "Théâtral"
          ],
          "rep": 1,
          "exp": "Le point de vue **interne** adopte le regard et les pensées d'un unique personnage."
        }
      ]
    },
    {
      "id": "f3",
      "matiere": "francais",
      "titre": "Le récit fantastique : entre réel et surnaturel",
      "duree": "11 min",
      "resume": "Distinguer fantastique, merveilleux et science-fiction, et analyser les procédés de l'angoisse.",
      "sections": [
        {
          "sousTitre": "1. Qu'est-ce que le fantastique ?",
          "contenu": "Selon Tzvetan Todorov, le fantastique naît de l'**hésitation** du personnage (et du lecteur) face à un événement étrange qui fait irruption dans un **cadre réaliste et quotidien** : explication rationnelle (folie, rêve, coïncidence) ou surnaturelle (fantôme, malédiction) ?\n• **Merveilleux** (contes) : le surnaturel est normal, personne ne s'en étonne.\n• **Fantastique** (Maupassant, Poe, Gautier) : le surnaturel fait peur et crée le doute.\n• **Science-fiction** : univers futuriste ou technologique scientifiquement extrapolé."
        },
        {
          "sousTitre": "2. Procédés de l'angoisse et du doute",
          "contenu": "• Champ lexical de la peur, de la folie, de l'ombre, du froid.\n• Modalisation (adverbes et verbes de doute : *peut-être, sembler, croire, paraître*, conditionnel).\n• Questions rhétoriques et phrases exclamatives ou inachevées (points de suspension).\n• Glissement progressif de l'ordinaire vers l'inquiétant (nuits, brouillard, miroirs, doubles)."
        }
      ],
      "aRetenir": [
        "Un récit fantastique commence **toujours** dans le réel rassurant pour faire douter le lecteur.",
        "La 1re personne (« je ») renforce l'effet d'angoisse et l'ambiguïté sur la folie du narrateur.",
        "La modalisation traduit le degré de certitude ou de doute du locuteur."
      ],
      "pieges": [
        "Ne pas classer *Harry Potter* ou un conte de fées dans le fantastique : ce sont des récits merveilleux / de fantasy."
      ],
      "objectifs": [
        "Distinguer clairement fantastique, merveilleux et science-fiction.",
        "Repérer les procédés de l'angoisse et la modalisation.",
        "Justifier le doute du lecteur à partir d'indices précis."
      ],
      "miniQuiz": [
        {
          "q": "Dans quel genre les créatures magiques sont-elles acceptées comme normales ?",
          "choix": [
            "Fantastique",
            "Merveilleux",
            "Réaliste",
            "Autobiographie"
          ],
          "rep": 1,
          "exp": "Dans le **merveilleux** (contes), le surnaturel ne provoque ni doute ni peur."
        },
        {
          "q": "Quel mot est un modalisateur de doute ?",
          "choix": [
            "Assurément",
            "Peut-être",
            "Toujours",
            "Jamais"
          ],
          "rep": 1,
          "exp": "**Peut-être** exprime l'incertitude du narrateur."
        }
      ]
    },
    {
      "id": "f4",
      "matiere": "francais",
      "titre": "Étude de la langue : voix passive, discours & accords",
      "duree": "14 min",
      "resume": "Les points de grammaire essentiels en contrôle de 4ème : voix, discours indirect, subordonnées et accords.",
      "sections": [
        {
          "sousTitre": "1. Voix active et voix passive",
          "contenu": "À la **voix active**, le sujet fait l'action (« Le vent **renverse** l'arbre »).\nÀ la **voix passive**, le sujet subit l'action (« L'arbre **est renversé** par le vent »).\n• Règle d'or : le temps du verbe passif est **toujours celui de l'auxiliaire *être***.\n• Le COD de la phrase active devient sujet ; le sujet devient **complément d'agent** (introduit par *par* ou *de*)."
        },
        {
          "sousTitre": "2. Discours direct et discours indirect",
          "contenu": "Passage du discours direct au discours indirect (avec un verbe introducteur au **passé**) :\n• **Présent → Imparfait** (« Il part » → il dit qu'il *partait*).\n• **Passé composé → Plus-que-parfait** (« J'ai fini » → qu'il *avait fini*).\n• **Futur → Conditionnel présent** (« Je viendrai » → qu'il *viendrait*).\n• **Impératif → *de* + infinitif** (« Sors ! » → lui ordonna *de sortir*).\n• Modification des pronoms et des repères temporels (*demain → le lendemain*, *hier → la veille*)."
        },
        {
          "sousTitre": "3. Phrase complexe & accord du participe passé",
          "contenu": "• **Juxtaposition** (virgule, point-virgule, deux-points), **coordination** (*mais, ou, et, or, ni, car*), **subordination** (conjonction *que, quand, parce que, bien que* ou pronom relatif *qui, que, dont, où*).\n• **Accord du participe passé** :\n  - Avec *être* : s'accorde avec le **sujet** (« Elles sont parties »).\n  - Avec *avoir* : s'accorde avec le **COD uniquement s'il est placé avant le verbe** (« Les fleurs que j'ai **cueillies** » / « J'ai **cueilli** des fleurs »)."
        }
      ],
      "aRetenir": [
        "Passif : « fut découvert » = passé simple passif (car « fut » est au passé simple).",
        "Après « bien que » → **subjonctif** (« bien qu'il soit ») ; après « après que » → **indicatif** (« après qu'il a fini »).",
        "Toujours poser la question « qu'est-ce que / qui ? » pour repérer un COD placé avant *avoir*."
      ],
      "pieges": [
        "Ne pas écrire « *est renversé » au présent alors que l'actif était à l'imparfait (« renversait » → « était renversé »).",
        "Ne pas accorder un participe passé avec *avoir* quand il n'y a pas de COD devant."
      ],
      "objectifs": [
        "Transformer une phrase entre voix active et voix passive sans erreur de temps.",
        "Transposer une réplique du discours direct au discours indirect.",
        "Accorder correctement les participes passés avec être et avoir."
      ],
      "miniQuiz": [
        {
          "q": "Mets au passif : « L'orage détruit la cabane. »",
          "choix": [
            "La cabane fut détruite par l'orage.",
            "La cabane est détruite par l'orage.",
            "La cabane était détruite par l'orage.",
            "La cabane a été détruite par l'orage."
          ],
          "rep": 1,
          "exp": "« détruit » est au présent → auxiliaire « est » au présent : **est détruite**."
        },
        {
          "q": "Accord : « Elle a (acheté / achetée) une robe puis l'a (porté / portée). »",
          "choix": [
            "acheté / porté",
            "acheté / portée",
            "achetée / portée",
            "achetée / porté"
          ],
          "rep": 1,
          "exp": "1er verbe : COD après (*une robe*) → **acheté**. 2e verbe : COD avant (*l'* = la robe) → **portée**."
        }
      ]
    },
    {
      "id": "hg1",
      "matiere": "histoire_geo",
      "titre": "Le XVIIIe siècle : Lumières, traites & Révolution française",
      "duree": "14 min",
      "resume": "Philosophes des Lumières, commerce triangulaire et grandes étapes de la Révolution (1789–1799).",
      "sections": [
        {
          "sousTitre": "1. La philosophie des Lumières",
          "contenu": "Au XVIIIe siècle, des penseurs (Voltaire, Rousseau, Montesquieu, Diderot, d'Alembert) défendent la **raison**, la **liberté de pensée**, la **tolérance**, la **souveraineté populaire** et la **séparation des pouvoirs** (exécutif, législatif, judiciaire chez Montesquieu).\n• L'*Encyclopédie* (Diderot et d'Alembert, 1751–1772) vise à diffuser les savoirs contre l'ignorance et l'absolutisme."
        },
        {
          "sousTitre": "2. Traites négrières et esclavage",
          "contenu": "Le **commerce triangulaire** relie l'Europe (produits manufacturés), l'Afrique (achat d'esclaves), et l'Amérique/Antilles (travail forcé dans les plantations de sucre, café, coton ramenés en Europe). Les esclaves sont considérés comme des « biens meubles » par le **Code noir** (1685). Première abolition en France en **1794**, rétablie par Napoléon en 1802, abolition définitive en **1848** (Victor Schœlcher)."
        },
        {
          "sousTitre": "3. La Révolution française (1789–1799)",
          "contenu": "• **5 mai 1789** : ouverture des États généraux à Versailles.\n• **20 juin 1789** : serment du Jeu de paume.\n• **14 juillet 1789** : prise de la Bastille (fin symbolique de l'absolutisme).\n• **4 août 1789** : abolition des privilèges.\n• **26 août 1789** : adoption de la **Déclaration des Droits de l'Homme et du Citoyen (DDHC)**.\n• **21 septembre 1792** : proclamation de la **Ire République**.\n• **1793–1794** : la Terreur (Robespierre).\n• **9 novembre 1799** : coup d'État du 18 Brumaire de Napoléon Bonaparte."
        }
      ],
      "aRetenir": [
        "Voltaire = tolérance & liberté d'expression ; Montesquieu = séparation des pouvoirs ; Rousseau = contrat social & souveraineté du peuple.",
        "1789 = prise de la Bastille + abolition des privilèges + DDHC.",
        "1848 = abolition définitive de l'esclavage en France (IIe République)."
      ],
      "pieges": [
        "La Révolution française ne commence pas par la République : de 1789 à 1792, la France est d'abord une **monarchie constitutionnelle** !"
      ],
      "objectifs": [
        "Associer chaque philosophe des Lumières à son idée majeure.",
        "Expliquer le fonctionnement du commerce triangulaire et l'abolition.",
        "Maîtriser la chronologie clé de la Révolution (1789–1799)."
      ],
      "miniQuiz": [
        {
          "q": "Quel philosophe prône la séparation des pouvoirs ?",
          "choix": [
            "Voltaire",
            "Montesquieu",
            "Rousseau",
            "Diderot"
          ],
          "rep": 1,
          "exp": "**Montesquieu** dans *De l'esprit des lois* (1748)."
        },
        {
          "q": "Quel événement a lieu le 4 août 1789 ?",
          "choix": [
            "Prise de la Bastille",
            "Abolition des privilèges",
            "Proclamation de la République",
            "Coup d'État de Napoléon"
          ],
          "rep": 1,
          "exp": "La nuit du **4 août 1789** met fin aux privilèges seigneuriaux."
        }
      ]
    },
    {
      "id": "hg2",
      "matiere": "histoire_geo",
      "titre": "Le XIXe siècle : industrialisation, colonisation & IIIe République",
      "duree": "13 min",
      "resume": "Transformations économiques et sociales, expansion coloniale et enracinement républicain.",
      "sections": [
        {
          "sousTitre": "1. L'âge industriel",
          "contenu": "À partir de la machine à vapeur (charbon), puis de l'électricité et du pétrole, l'industrie et le **chemin de fer** bouleversent les paysages et l'économie. Apparition de deux grandes classes sociales : la **bourgeoisie** (propriétaire des usines et capitaux) et le **prolétariat** (ouvriers aux conditions de travail très dures : journées de 12–14 h, travail des enfants, absence de protection sociale)."
        },
        {
          "sousTitre": "2. Conquêtes et sociétés coloniales",
          "contenu": "Les puissances européennes (France, Royaume-Uni…) conquièrent l'Afrique et l'Asie pour des motifs **économiques** (matières premières, débouchés), **politiques/stratégiques** (prestige, rivalités nationales) et **idéologiques** (discours de « mission civilisatrice », ex. Jules Ferry). Les populations colonisées subissent domination, travaux forcés et inégalité des droits (code de l'indigénat)."
        },
        {
          "sousTitre": "3. L'enracinement de la IIIe République (1870–1940)",
          "contenu": "• **Symboles** : Marianne, drapeau tricolore, *La Marseillaise*, fête du 14 juillet (1880).\n• **Grandes lois** : liberté de la presse et de réunion (1881), **lois Jules Ferry** rendant l'école primaire **gratuite, laïque et obligatoire** (1881–1882), droit syndical (1884), **loi de séparation des Églises et de l'État (9 décembre 1905)**.\n• **Affaire Dreyfus** (1894–1906) : divise la France et renforce l'attachement aux valeurs républicaines."
        }
      ],
      "aRetenir": [
        "1881–1882 : école gratuite, laïque et obligatoire (Jules Ferry).",
        "1905 : loi de séparation des Églises et de l'État (principe de **laïcité**).",
        "Industrialisation = essor du chemin de fer, de l'exode rural et de la question ouvrière."
      ],
      "pieges": [
        "Ne pas confondre la **IIe République (1848–1851)** (suffrage universel masculin, abolition esclavage) et la **IIIe République (1870–1940)**."
      ],
      "objectifs": [
        "Expliquer l'essor industriel et la naissance de la question ouvrière.",
        "Identifier les motifs et les formes de la colonisation européenne.",
        "Citer les grandes lois fondatrices de la IIIe République."
      ],
      "miniQuiz": [
        {
          "q": "Qui est associé aux lois scolaires gratuites, laïques et obligatoires (1881–1882) ?",
          "choix": [
            "Victor Schœlcher",
            "Jules Ferry",
            "Jean Jaurès",
            "Napoléon"
          ],
          "rep": 1,
          "exp": "**Jules Ferry** fonde l'école primaire publique républicaine."
        },
        {
          "q": "Quelle est la date de la loi de séparation des Églises et de l'État ?",
          "choix": [
            "1848",
            "1881",
            "1905",
            "1914"
          ],
          "rep": 2,
          "exp": "La loi du **9 décembre 1905** établit la laïcité de l'État."
        }
      ]
    },
    {
      "id": "hg3",
      "matiere": "histoire_geo",
      "titre": "Géographie : urbanisation, mobilités & mers/océans",
      "duree": "12 min",
      "resume": "Comprendre la mondialisation par les métropoles, les flux humains et les espaces maritimes.",
      "sections": [
        {
          "sousTitre": "1. Un monde urbanisé et métropolisé",
          "contenu": "Plus de **56 %** de la population mondiale vit désormais en ville. La **métropolisation** concentre populations, activités économiques, sièges sociaux, culture et pouvoirs de décision dans les plus grandes villes (**villes mondiales** : New York, Tokyo, Londres, Paris). Conséquences : étalement urbain, **gentrification** des centres-villes, inégalités socio-spatiales (quartiers d'affaires vs bidonvilles dans les pays en développement)."
        },
        {
          "sousTitre": "2. Les mobilités humaines transnationales",
          "contenu": "Trois grands types de flux :\n• **Migrations de travail** (recherche d'un meilleur emploi) et migrations **climatiques / politiques** (réfugiés fuyant guerre ou persécutions).\n• **Tourisme international** : concentre des centaines de millions de déplacements, génère des revenus mais aussi des pressions écologiques et culturelles.\n• Effets : *brain drain* (fuite des cerveaux) et transferts d'argent (*remises*) vers les pays d'origine."
        },
        {
          "sousTitre": "3. Des espaces maritimes stratégiques",
          "contenu": "Environ **80 à 90 % du commerce mondial** en volume transite par voie maritime (**conteneurisation**). Les routes majeures passent par des détroits et canaux stratégiques : **Suez, Panama, Malacca, Ormuz, Gibraltar**. Les **ZEE** (Zones Économiques Exclusives) s'étendent jusqu'à **200 milles marins** des côtes et donnent l'exclusivité sur les ressources (pêche, hydrocarbures, énergies marines)."
        }
      ],
      "aRetenir": [
        "Métropole = grande ville concentrant fonctions de commandement (politique, économique, culturel).",
        "Les 2 grands canaux mondiaux sont **Suez** (Égypte) et **Panama** (Amérique centrale).",
        "La France possède la 2e plus vaste **ZEE** mondiale grâce à ses territoires d'outre-mer."
      ],
      "pieges": [
        "Ne pas confondre **migrant** (terme général), **réfugié** (statut juridique protégeant une personne persécutée) et **touriste** (séjour temporaire de loisir)."
      ],
      "objectifs": [
        "Décrire la métropolisation et ses effets sur les territoires.",
        "Distinguer migrations économiques, réfugiés et tourisme.",
        "Localiser les routes maritimes majeures et définir une ZEE."
      ],
      "miniQuiz": [
        {
          "q": "Quelle part du commerce mondial (en volume) passe par la mer ?",
          "choix": [
            "20 %",
            "45 %",
            "80 à 90 %",
            "100 %"
          ],
          "rep": 2,
          "exp": "Grâce à la conteneurisation, **80 à 90 %** des échanges en volume sont maritimes."
        },
        {
          "q": "Quelle est la largeur maximale d'une ZEE à partir des côtes ?",
          "choix": [
            "12 milles",
            "50 milles",
            "200 milles marins",
            "1 000 km"
          ],
          "rep": 2,
          "exp": "Une Zone Économique Exclusive s'étend jusqu'à **200 milles marins**."
        }
      ]
    },
    {
      "id": "hg4",
      "matiere": "histoire_geo",
      "titre": "EMC : libertés, justice en France & esprit critique",
      "duree": "10 min",
      "resume": "Connaître les libertés fondamentales, l'organisation de la justice et la vérification de l'information.",
      "sections": [
        {
          "sousTitre": "1. Libertés individuelles et collectives",
          "contenu": "En France, les libertés sont garanties par la Constitution et la DDHC (ex. liberté d'expression, de conscience, d'association, de manifester). Elles ont des **limites fixées par la loi** pour protéger les autres : interdiction de la diffamation, de l'injure, de la haine et du harcèlement (y compris en ligne)."
        },
        {
          "sousTitre": "2. La justice en France",
          "contenu": "• **Justice civile** : règle les conflits entre particuliers (divorce, loyers, voisinage) → tribunal judiciaire.\n• **Justice pénale** : juge les infractions à la loi selon leur gravité :\n  1. **Contraventions** → tribunal de police (amende).\n  2. **Délits** → tribunal correctionnel (prison jusqu'à 10 ans, amende).\n  3. **Crimes** → cour d'assises (jurés populaires, réclusion jusqu'à perpétuité).\n• Principes clés : **présomption d'innocence**, droit à un avocat, possibilité de faire **appel**, indépendance des juges."
        },
        {
          "sousTitre": "3. S'informer avec esprit critique",
          "contenu": "Face à une information (réseaux sociaux, *fake news*, théories du complot), vérifier systématiquement : **qui** publie (source fiable, journaliste identifié ?), **quand** (date), **d'autres sources** indépendantes confirment-elles le fait (croisement des sources) ?"
        }
      ],
      "aRetenir": [
        "Contravention → tribunal de police ; Délit → correctionnel ; Crime → cour d'assises.",
        "Toute personne accusée est présumée innocente jusqu'à sa condamnation définitive.",
        "La liberté s'arrête là où commence celle d'autrui (art. 4 de la DDHC)."
      ],
      "pieges": [
        "La liberté d'expression n'autorise **jamais** l'injure, la diffamation ni l'incitation à la haine."
      ],
      "objectifs": [
        "Expliquer les libertés fondamentales et leurs limites légales.",
        "Attribuer chaque infraction au bon tribunal pénal.",
        "Appliquer une méthode de vérification face à une infox."
      ],
      "miniQuiz": [
        {
          "q": "Quel tribunal juge les crimes les plus graves en France ?",
          "choix": [
            "Tribunal de police",
            "Tribunal correctionnel",
            "Cour d'assises",
            "Tribunal administratif"
          ],
          "rep": 2,
          "exp": "La **cour d'assises** (avec un jury populaire) juge les crimes."
        },
        {
          "q": "La liberté d'expression autorise-t-elle la diffamation sur les réseaux ?",
          "choix": [
            "Oui, toujours",
            "Non, c'est interdit par la loi",
            "Seulement en privé",
            "Seulement anonymement"
          ],
          "rep": 1,
          "exp": "L'injure, la diffamation et le harcèlement sont des limites fixées par la loi."
        }
      ]
    },
    {
      "id": "pc1",
      "matiere": "physique",
      "titre": "Air, molécules, atomes & combustions",
      "duree": "12 min",
      "resume": "Composition de l'air, modèles moléculaires, équations de combustion et conservation de la masse.",
      "sections": [
        {
          "sousTitre": "1. Composition de l'air & pression",
          "contenu": "L'air est un **mélange homogène** gazeux composé approximativement de **78 % de diazote ($N_2$)**, **21 % de dioxygène ($O_2$)** et **1 % d'autres gaz** (argon, $CO_2$, vapeur d'eau). L'air possède une masse : environ **$1{,}2\\text{ g/L}$** (ou $1{,}3\\text{ g/L}$ à 0 °C) à pression atmosphérique normale."
        },
        {
          "sousTitre": "2. Atomes, molécules et formules chimiques",
          "contenu": "• **Atomes clés** (modèles colorés) : Carbone C (noir), Hydrogène H (blanc), Oxygène O (rouge), Azote N (bleu).\n• **Molécules à connaître** : eau $H_2O$, dioxygène $O_2$, diazote $N_2$, dioxyde de carbone $CO_2$, méthane $CH_4$, monoxyde de carbone $CO$ (toxique !)."
        },
        {
          "sousTitre": "3. Transformations chimiques & combustions",
          "contenu": "Dans une transformation chimique, les **réactifs** disparaissent pour former des **produits** : il y a **conservation du nombre et du type d'atomes**, donc **conservation de la masse** (Lavoisier).\n• Combustion du carbone : $C + O_2 \\rightarrow CO_2$ (test de $CO_2$ : trouble l'eau de chaux).\n• Combustion complète du méthane : $CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$.\n• Si le dioxygène manque, la combustion est **incomplète** et produit du **monoxyde de carbone ($CO$)**, gaz mortel inodore et incolore."
        }
      ],
      "aRetenir": [
        "Air ≈ 4/5 diazote ($N_2$) + 1/5 dioxygène ($O_2$).",
        "La masse totale des réactifs consommés est égale à la masse totale des produits formés.",
        "Test du $CO_2$ : il trouble l'eau de chaux. Test du $O_2$ : il ravive une bûchette incandescente."
      ],
      "pieges": [
        "Ne pas confondre **mélange** (plusieurs types de molécules, ex. air) et **corps pur** (un seul type de molécule, ex. eau distillée $H_2O$)."
      ],
      "objectifs": [
        "Connaître la composition de l'air et les formules moléculaires de base.",
        "Écrire et équilibrer une équation de combustion.",
        "Appliquer la conservation de la masse (Lavoisier)."
      ],
      "miniQuiz": [
        {
          "q": "Quel test permet d'identifier le dioxygène ($O_2$) ?",
          "choix": [
            "Trouble l'eau de chaux",
            "Ravive une bûchette incandescente",
            "Produit un aboiement",
            "Colore le sulfate de cuivre"
          ],
          "rep": 1,
          "exp": "Le **$O_2$** entretient la combustion et ravive une bûchette incandescente."
        },
        {
          "q": "Quel gaz mortel produit une combustion incomplète ?",
          "choix": [
            "$N_2$",
            "$O_2$",
            "$CO$",
            "$H_2O$"
          ],
          "rep": 2,
          "exp": "Le **monoxyde de carbone ($CO$)** est toxique, inodore et incolore."
        }
      ]
    },
    {
      "id": "pc2",
      "matiere": "physique",
      "titre": "Masse volumique & états de la matière",
      "duree": "10 min",
      "resume": "Calculer la masse volumique, convertir les unités et interpréter les changements d'état.",
      "sections": [
        {
          "sousTitre": "1. Formule de la masse volumique",
          "contenu": "La masse volumique $\\rho$ (rhô) relie la masse $m$ et le volume $V$ d'une substance :\n$$\\rho = \\frac{m}{V} \\qquad m = \\rho \\times V \\qquad V = \\frac{m}{\\rho}$$\n• Unités usuelles : $\\text{kg/m}^3$, $\\text{kg/L}$ ou $\\text{g/cm}^3$ (attention : $1\\text{ cm}^3 = 1\\text{ mL}$ et $1\\text{ L} = 1\\text{ dm}^3$).\n• **Eau liquide** : $\\rho_{\\text{eau}} = 1\\text{ g/cm}^3 = 1\\text{ kg/L} = 1000\\text{ kg/m}^3$."
        },
        {
          "sousTitre": "2. Flottabilité",
          "contenu": "Un objet solide homogène **flotte** sur l'eau si $\\rho_{\\text{objet}} < \\rho_{\\text{eau}}$ (ex. bois, glace $\\approx 0{,}92\\text{ g/cm}^3$, huile), et **coule** si $\\rho_{\\text{objet}} > \\rho_{\\text{eau}}$ (ex. fer $7{,}8\\text{ g/cm}^3$, aluminium $2{,}7\\text{ g/cm}^3$)."
        },
        {
          "sousTitre": "3. Description microscopique des 3 états",
          "contenu": "• **Solide** : molécules liées, ordonnées et serrées (forme et volume propres).\n• **Liquide** : molécules proches, désordonnées et mobiles (volume propre, pas de forme propre).\n• **Gaz** : molécules très espacées et agitées (ni forme ni volume propres : compressible et expansible)."
        }
      ],
      "aRetenir": [
        "Toujours vérifier la cohérence des unités avant de diviser : $\\text{g}$ avec $\\text{cm}^3$, ou $\\text{kg}$ avec $\\text{m}^3$.",
        "Lors d'un changement d'état, le **volume** peut changer mais la **masse** (et le nombre de molécules) reste constante."
      ],
      "pieges": [
        "$1\\text{ kg/L} = 1000\\text{ kg/m}^3$ (car il y a $1000\\text{ L}$ dans $1\\text{ m}^3$)."
      ],
      "objectifs": [
        "Calculer $\\rho$, $m$ ou $V$ avec les bonnes unités.",
        "Prévoir si un objet flotte ou coule dans l'eau.",
        "Décrire solid, liquide et gaz à l'échelle microscopique."
      ],
      "miniQuiz": [
        {
          "q": "Un liquide a $m = 80\\text{ g}$ et $V = 100\\text{ mL}$. Sa masse volumique vaut :",
          "choix": [
            "$0{,}8\\text{ g/mL}$",
            "$1{,}25\\text{ g/mL}$",
            "$8\\text{ g/mL}$",
            "$800\\text{ g/mL}$"
          ],
          "rep": 0,
          "exp": "$\\rho = 80 / 100 = 0{,}8\\text{ g/mL}$ (plus léger que l'eau : flotte !)."
        },
        {
          "q": "Lors de la fonte de la glace, la masse totale :",
          "choix": [
            "Augmente",
            "Diminue",
            "Reste identique",
            "Double"
          ],
          "rep": 2,
          "exp": "Le nombre de molécules ne change pas : la **masse se conserve**."
        }
      ]
    },
    {
      "id": "pc3",
      "matiere": "physique",
      "titre": "Électricité : intensité, tension & loi d'Ohm",
      "duree": "14 min",
      "resume": "Mesurer I et U, appliquer les lois en série/dérivation et calculer une résistance avec U = R × I.",
      "sections": [
        {
          "sousTitre": "1. Grandeurs et appareils de mesure",
          "contenu": "• **Intensité $I$** (en **ampères, A**) : se mesure avec un **ampèremètre** branché en **série**.\n• **Tension $U$** (en **volts, V**) : se mesure avec un **voltmètre** branché en **dérivation**.\n• **Résistance $R$** (en **ohms, $\\Omega$**) : se mesure avec un **ohmmètre** hors circuit."
        },
        {
          "sousTitre": "2. Lois dans les circuits",
          "contenu": "• **Circuit en série** :\n  - **Loi d'unicité de l'intensité** : $I$ est identique partout ($I_1 = I_2 = I$).\n  - **Loi d'additivité des tensions** : $U_{\\text{générateur}} = U_1 + U_2$.\n• **Circuit en dérivation** :\n  - **Loi d'additivité des intensités** : $I_{\\text{branche principale}} = I_1 + I_2$.\n  - **Loi d'unicité de la tension** : $U$ est identique aux bornes de chaque branche ($U_1 = U_2 = U$)."
        },
        {
          "sousTitre": "3. Loi d'Ohm",
          "contenu": "Aux bornes d'un conducteur ohmique (résistor) de résistance $R$, la tension $U$ est proportionnelle à l'intensité $I$ :\n$$U = R \\times I \\qquad R = \\frac{U}{I} \\qquad I = \\frac{U}{R}$$\nUnités impératives : **$U$ en V**, **$R$ en $\\Omega$**, **$I$ en A** (attention : $100\\text{ mA} = 0{,}1\\text{ A}$ !)."
        }
      ],
      "aRetenir": [
        "La caractéristique $U = f(I)$ d'un conducteur ohmique est une **droite passant par l'origine**.",
        "Ampèremètre en **série** ; Voltmètre en **dérivation**.",
        "Toujours convertir les mA en A et les k$\\Omega$ en $\\Omega$ avant d'appliquer $U = R \\times I$."
      ],
      "pieges": [
        "Oublier de convertir $200\\text{ mA}$ en $0{,}2\\text{ A}$ (ce qui fausse le résultat d'un facteur 1000 !)."
      ],
      "objectifs": [
        "Placer correctement ampèremètre, voltmètre et ohmmètre.",
        "Appliquer les lois d'unicité et d'additivité en série et dérivation.",
        "Utiliser la loi d'Ohm $U = R \\times I$ avec les bonnes unités."
      ],
      "miniQuiz": [
        {
          "q": "Convertis $250\\text{ mA}$ en ampères :",
          "choix": [
            "2,5 A",
            "0,25 A",
            "0,025 A",
            "25 A"
          ],
          "rep": 1,
          "exp": "On divise par 1000 : $250\\text{ mA} = 0{,}25\\text{ A}$."
        },
        {
          "q": "Si $R = 20\\,\\Omega$ et $I = 0{,}5\\text{ A}$, que vaut $U$ ?",
          "choix": [
            "40 V",
            "10 V",
            "20,5 V",
            "0,025 V"
          ],
          "rep": 1,
          "exp": "$U = R \\times I = 20 \\times 0{,}5 = 10\\text{ V}$."
        }
      ]
    },
    {
      "id": "pc4",
      "matiere": "physique",
      "titre": "Vitesse, mouvements, lumière & son",
      "duree": "11 min",
      "resume": "Décrire un mouvement, calculer une vitesse et comprendre la propagation de la lumière et du son.",
      "sections": [
        {
          "sousTitre": "1. Mouvement et vitesse",
          "contenu": "Un mouvement est décrit par sa **trajectoire** (rectiligne, circulaire, curviligne) et l'évolution de sa **vitesse** (uniforme, accéléré, ralenti/décéléré).\n$$v = \\frac{d}{t} \\qquad \\text{avec } 1\\text{ m/s} = 3{,}6\\text{ km/h}$$\nLe mouvement dépend du **référentiel** choisi (ex. un passager est immobile par rapport au train, en mouvement par rapport au quai)."
        },
        {
          "sousTitre": "2. Lumière et son : vitesses comparées",
          "contenu": "• **Lumière** : se propage en ligne droite dans un milieu transparent homogène, **même dans le vide**, à environ **$c = 300\\,000\\text{ km/s}$** ($3 \\times 10^8\\text{ m/s}$).\n• **Son** : nécessite un **milieu matériel** (air, eau, solide — **ne se propage pas dans le vide !**). Dans l'air à 20 °C : **$v_{\\text{son}} \\approx 340\\text{ m/s}$**.\n• **Orage** : on voit l'éclair instantanément et on entend le tonnerre plus tard ($d \\approx 340 \\times t$)."
        }
      ],
      "aRetenir": [
        "1 année-lumière (a.l.) est une unité de **distance** (pas de temps) : distance parcourue par la lumière en 1 an.",
        "Dans l'air, la lumière va près d'un million de fois plus vite que le son."
      ],
      "pieges": [
        "Dire qu'on entend une explosion dans le vide spatial : faux, le son a besoin de matière pour vibrer !"
      ],
      "objectifs": [
        "Caractériser un mouvement par sa trajectoire et sa vitesse.",
        "Comparer propagation de la lumière et du son.",
        "Calculer la distance d'un orage ou d'un écho."
      ],
      "miniQuiz": [
        {
          "q": "Le son peut-il se propager dans le vide spatial ?",
          "choix": [
            "Oui, à 340 m/s",
            "Oui, à 300 000 km/s",
            "Non, jamais",
            "Seulement la nuit"
          ],
          "rep": 2,
          "exp": "Le son nécessite un **milieu matériel** (air, eau, solide)."
        },
        {
          "q": "En 2 secondes, quelle distance parcourt le son dans l'air ?",
          "choix": [
            "170 m",
            "340 m",
            "680 m",
            "600 000 km"
          ],
          "rep": 2,
          "exp": "$d = 340 \\times 2 = 680\\text{ m}$."
        }
      ]
    },
    {
      "id": "en1",
      "matiere": "anglais",
      "titre": "Prétérit simple vs Prétérit Be + V-ing",
      "duree": "11 min",
      "resume": "Raconter un événement passé, conjuguer les verbes réguliers/irréguliers et articuler deux actions.",
      "sections": [
        {
          "sousTitre": "1. Prétérit simple (action terminée et datée)",
          "contenu": "Utilisé pour une action **finie, datée et coupée du présent** (*yesterday, last week, in 2020, two days ago*).\n• Réguliers : **V + -ed** (*watched, played, stopped*).\n• Irréguliers : 2e colonne (*went, saw, did, made, took, bought, spoke, wrote*).\n• Négation & question : **didn't + BV** / **Did + sujet + BV ?**\nExemple : *Did you watch the match? No, I didn't watch it, I went to bed.*"
        },
        {
          "sousTitre": "2. Prétérit en Be + V-ing (action en cours dans le passé)",
          "contenu": "Forme : **was / were + V-ing**. Exprime une action **en cours de déroulement** à un moment précis du passé, souvent interrompue par une action courte au prétérit simple.\nExemple : *I **was reading** a book **when** the phone **rang**.*"
        }
      ],
      "aRetenir": [
        "Après `did` ou `didn't`, le verbe revient toujours à la **base verbale** (jamais de `-ed` !).",
        "Schéma classique : *While + was/were V-ing, prétérit simple*."
      ],
      "pieges": [
        "Ne jamais écrire *\"I didn't went\"* → toujours **\"I didn't go\"**.",
        "Attention aux sujets : *I / he / she / it **was*** ; *you / we / they **were***."
      ],
      "objectifs": [
        "Conjuguer les verbes réguliers et irréguliers au prétérit simple.",
        "Construire questions et négations avec did / didn't + BV.",
        "Articuler action en cours (was/were + V-ing) et action courte."
      ],
      "miniQuiz": [
        {
          "q": "Complete: « When I arrived, Tom ___ TV. »",
          "choix": [
            "watched",
            "was watching",
            "is watching",
            "watch"
          ],
          "rep": 1,
          "exp": "Action en cours interrompue par *arrived* → **was watching**."
        },
        {
          "q": "Choose the correct negative:",
          "choix": [
            "She didn't saw him.",
            "She didn't see him.",
            "She doesn't saw him.",
            "She no saw him."
          ],
          "rep": 1,
          "exp": "Après *didn't*, toujours la base verbale : **see**."
        }
      ]
    },
    {
      "id": "en2",
      "matiere": "anglais",
      "titre": "Present Perfect (have/has + participe passé)",
      "duree": "12 min",
      "resume": "Relier le passé et le présent avec ever, never, already, yet, since et for.",
      "sections": [
        {
          "sousTitre": "1. Formation et emploi",
          "contenu": "Forme : **have / has + participe passé** (*V-ed* ou 3e colonne des verbes irréguliers : *seen, done, been, gone, written, eaten*).\nUtilisé pour :\n• Un **bilan / expérience de vie** (sans date précise) : *Have you **ever** visited London? — No, I have **never** been there.*\n• Une action commencée dans le passé qui **continue aujourd'hui**.\n• Un fait récent avec conséquence visible dans le présent (*I have lost my keys!*)."
        },
        {
          "sousTitre": "2. Since vs For",
          "contenu": "• **SINCE** + point de départ précis (*since 2022, since Monday, since I was ten*).\n• **FOR** + durée (*for three years, for two hours, for a long time*).\n• **ALREADY** (affirmation : déjà), **YET** (négation/question : pas encore / déjà)."
        }
      ],
      "aRetenir": [
        "Dès qu'une date précise et terminée est mentionnée (*yesterday, in 2019*), utiliser le **prétérit simple** (jamais le present perfect !).",
        "*since* = point de départ ; *for* = durée."
      ],
      "pieges": [
        "En français on utilise le présent (« J'habite ici depuis 3 ans »), en anglais on utilise le **present perfect** (*I have lived here for 3 years*)."
      ],
      "objectifs": [
        "Former le Present Perfect avec have/has + participe passé.",
        "Choisir justement entre since et for.",
        "Distinguer Present Perfect et prétérit simple."
      ],
      "miniQuiz": [
        {
          "q": "Complete: « We have known each other ___ 3 years. »",
          "choix": [
            "since",
            "for",
            "ago",
            "in"
          ],
          "rep": 1,
          "exp": "*3 years* est une **durée** → **for**."
        },
        {
          "q": "Complete: « Yesterday, I ___ my homework. »",
          "choix": [
            "have finished",
            "finished",
            "finish",
            "has finished"
          ],
          "rep": 1,
          "exp": "Repère passé daté (*Yesterday*) → **prétérit simple** (`finished`)."
        }
      ]
    },
    {
      "id": "en3",
      "matiere": "anglais",
      "titre": "Comparatifs, superlatifs & expression du futur",
      "duree": "11 min",
      "resume": "Comparer des objets ou des personnes et choisir entre will, be going to et present Be+V-ing.",
      "sections": [
        {
          "sousTitre": "1. Comparatifs et superlatifs",
          "contenu": "• **Adjectif court** (1 syllabe, ou 2 finissant en `-y`) :\n  - Comparatif : **adj-er + than** (*taller than, happier than*).\n  - Superlatif : **the + adj-est** (*the tallest, the happiest*).\n• **Adjectif long** (≥ 2 syllabes) :\n  - Comparatif : **more + adj + than** (*more interesting than*).\n  - Superlatif : **the most + adj** (*the most interesting*).\n• **Irréguliers indispensables** : *good → better → the best* ; *bad → worse → the worst* ; *far → farther/further → the farthest/furthest*."
        },
        {
          "sousTitre": "2. Exprimer le futur",
          "contenu": "• **Will + BV** : décision spontanée, prédiction incertaine, promesse (*I think it will rain* ; *I'll help you!*).\n• **Be going to + BV** : intention prévue ou preuve visible (*Look at those dark clouds, it's going to rain!*).\n• **Be + V-ing** (présent continu) : rendez-vous planifié et fixé (*I'm meeting Sarah tomorrow at 5*)."
        }
      ],
      "aRetenir": [
        "Ne jamais cumuler *more* et *-er* (*more taller* est interdit !).",
        "Négation de `will` = **`won't`**."
      ],
      "pieges": [
        "Ne pas dire *\"more good\"* ou *\"the most bad\"* : toujours **better / the best** et **worse / the worst**."
      ],
      "objectifs": [
        "Former comparatifs et superlatifs courts, longs et irréguliers.",
        "Choisir entre will, be going to et be + V-ing pour le futur."
      ],
      "miniQuiz": [
        {
          "q": "Complete: « This test is ___ than the last one. »",
          "choix": [
            "more easy",
            "easier",
            "the easiest",
            "easyer"
          ],
          "rep": 1,
          "exp": "Adjectif court en `-y` → `-y` devient `-ier` : **easier**."
        },
        {
          "q": "Complete: « I promise I ___ forget your birthday! »",
          "choix": [
            "won't",
            "am not going",
            "didn't",
            "haven't"
          ],
          "rep": 0,
          "exp": "Promesse → **will / won't**."
        }
      ]
    },
    {
      "id": "en4",
      "matiere": "anglais",
      "titre": "Modaux, connecteurs & expression écrite",
      "duree": "10 min",
      "resume": "Exprimer obligation, conseil, capacité et structurer un paragraphe clair niveau A2+/B1.",
      "sections": [
        {
          "sousTitre": "1. Les auxiliaires modaux (+ Base Verbale)",
          "contenu": "• **Can / Can't** : capacité, permission (*She can swim well*).\n• **Must / Mustn't** : obligation forte / **interdiction** (*You mustn't use your phone in class*).\n• **Don't have to** : **absence d'obligation** (≠ interdiction !).\n• **Should / Shouldn't** : conseil (*You should revise every day*).\nRègle d'or : les modaux ne prennent **jamais de `-s`** à la 3e personne, **jamais de `to`** après eux, et sont suivis de la **base verbale**."
        },
        {
          "sousTitre": "2. Connecteurs logiques pour l'écrit",
          "contenu": "• Introduire / ordonner : *First, Then, Next, Finally*.\n• Ajouter : *Moreover, Besides, Also*.\n• Opposer : *However, Although, But, Whereas*.\n• Cause / Conséquence : *Because, Since, So, Therefore*.\n• Conclure : *To conclude, In my opinion, All in all*."
        }
      ],
      "aRetenir": [
        "`mustn't` = **interdit** ; `don't have to` = **pas obligé**.",
        "Jamais de `to` ni de `-s` avec `can`, `must`, `should`, `will`."
      ],
      "pieges": [
        "Écrire *\"he cans\"* ou *\"you must to go\"* : deux fautes très pénalisées en contrôle !"
      ],
      "objectifs": [
        "Employer can, must, mustn't, don't have to et should sans erreur.",
        "Enrichir une rédaction avec des connecteurs logiques."
      ],
      "miniQuiz": [
        {
          "q": "Choose the right modal for advice: « You ___ sleep more before the test. »",
          "choix": [
            "mustn't",
            "should",
            "can't",
            "didn't"
          ],
          "rep": 1,
          "exp": "**should** exprime un conseil."
        },
        {
          "q": "Which connector expresses contrast (opposition)?",
          "choix": [
            "Moreover",
            "Therefore",
            "However",
            "First"
          ],
          "rep": 2,
          "exp": "**However** signifie « cependant / toutefois »."
        }
      ]
    },
    {
      "id": "svt1",
      "matiere": "svt",
      "titre": "Les volcans : mécanismes, éruptions et risques",
      "duree": "16 min",
      "diagram": "volcans",
      "resume": "Chapitre complet : structure interne d'un volcan, origine du magma, différence effusif vs explosif (viscosité & gaz), répartition mondiale et prévention du risque volcanique.",
      "objectifs": [
        "Décrire l'anatomie d'un volcan et distinguer clairement magma et lave.",
        "Expliquer pourquoi certains volcans sont effusifs et d'autres explosifs (silice, viscosité, gaz).",
        "Situer les principaux volcans sur Terre (dorsales, subduction, points chauds).",
        "Définir et évaluer le risque volcanique ($\\text{Risque} = \\text{Aléa} \\times \\text{Enjeu}$) et ses outils de surveillance."
      ],
      "glossaire": [
        {
          "terme": "Magma",
          "def": "Roche en fusion située en profondeur, **contenant des gaz dissous** (vapeur d'eau, $CO_2$, gaz soufrés)."
        },
        {
          "terme": "Lave",
          "def": "Magma arrivé **en surface**, qui a perdu une grande partie de ses gaz (magma dégazé)."
        },
        {
          "terme": "Chambre magmatique",
          "def": "Réservoir souterrain situé dans la croûte terrestre où s'accumule le magma avant une éruption."
        },
        {
          "terme": "Volcanisme effusif",
          "def": "Éruption « calme » à **lave fluide** formant des coulées rapides et un cône large (bouclier)."
        },
        {
          "terme": "Volcanisme explosif",
          "def": "Éruption violente à **magma visqueux** riche en gaz piégés : explosions, cendres et nuées ardentes."
        },
        {
          "terme": "Nuée ardente",
          "def": "Nuage brûlant (400 à 800 °C) de gaz, cendres et blocs rocheux dévalant les pentes à plus de 100–300 km/h."
        },
        {
          "terme": "Risque = Aléa × Enjeu",
          "def": "**Aléa** : probabilité qu'une éruption survienne. **Enjeu** : populations, villes et biens exposés."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Anatomie d'un volcan et origine du magma",
          "contenu": "En profondeur (entre 50 et 150 km sous la surface, dans le manteau supérieur), la température et la pression entraînent une **fusion partielle des roches** : c'est la naissance du **magma**.\n• Moins dense que les roches solides qui l'entourent, le magma remonte lentement et s'accumule dans une **chambre magmatique** (réservoir souterrain).\n• Lorsque la pression des gaz augmente ou que des fissures s'ouvrent, le magma monte par la **cheminée volcanique** jusqu'au **cratère**.\n• En sortant à l'air libre, le magma se dégaze et devient de la **lave**. L'accumulation des matériaux (lave refroidie, cendres, bombes) au fil des éruptions construit l'**édifice (ou cône) volcanique**."
        },
        {
          "sousTitre": "2. Pourquoi deux styles d'éruptions ? Le rôle clé de la silice et des gaz",
          "contenu": "Le style éruptif dépend directement de la **composition chimique du magma**, et surtout de sa teneur en **silice ($SiO_2$)** :\n• **Magma pauvre en silice → très FLUIDE** : les bulles de gaz remontent et s'échappent **facilement** à l'air libre, comme dans une bouteille ouverte doucement. Pas d'explosion majeure : c'est le **volcanisme effusif**.\n• **Magma riche en silice → très VISQUEUX** (pâteux) : les bulles de gaz restent **piégées** sous le bouchon de lave épaisse. La pression monte énormément jusqu'à faire éclater le sommet du volcan : c'est le **volcanisme explosif** (comme une bouteille de soda secouée qu'on débouche d'un coup !)."
        },
        {
          "sousTitre": "3. Volcanisme effusif vs Volcanisme explosif (exemples réels)",
          "contenu": "• **Volcans effusifs (« rouges »)** — ex. **Piton de la Fournaise** (La Réunion), **Kilauea** (Hawaï), **Etna** (souvent mixte) :\n  - Lave fluide rouge-orangé (1 000–1 200 °C), fontaines de lave, longues coulées rapides.\n  - Gaz émis calmement, peu de cendres.\n  - Édifice large à pentes douces (**volcan bouclier**).\n  - Danger surtout matériel (routes, maisons sur le trajet des coulées), mais évacuation généralement facile.\n\n• **Volcans explosifs (« gris »)** — ex. **Montagne Pelée** (Martinique, 1902 : ~29 000 morts), **Vésuve** (Pompéi, 79), **Mont Saint Helens** (États-Unis, 1980) :\n  - Magma visqueux formant un **dôme** ou une aiguille qui bouche le cratère.\n  - Explosions catastrophiques, **panache de cendres** montant à plusieurs km (perturbant aussi l'aviation), pluies de bombes volcaniques.\n  - **Nuées ardentes** (coulées pyroclastiques) ultra-rapides et mortelles.\n  - Cône élevé aux pentes raides (**stratovolcan**)."
        },
        {
          "sousTitre": "4. Où se trouvent les volcans sur Terre ?",
          "contenu": "Les volcans ne sont **pas répartis au hasard** : ils dessinent les frontières des plaques lithosphériques :\n• **Dorsales océaniques** (ex. Islande, milieu de l'Atlantique) : divergence des plaques → **volcanisme effusif** sous-marin ou insulaire.\n• **Zones de subduction** (ex. **Ceinture de feu du Pacifique**, Andes, Japon, Antilles / Montagne Pelée) : une plaque océanique plonge sous une autre et libère de l'eau qui fait fondre le manteau → **volcanisme explosif**.\n• **Points chauds** (ex. **La Réunion**, **Hawaï**) : remontée très chaude au milieu d'une plaque → **volcanisme effusif**."
        },
        {
          "sousTitre": "5. Prévoir et se protéger : surveillance et risque volcanique",
          "contenu": "On ne peut pas empêcher une éruption, mais on peut **prévoir** le moment où le volcan se réveille et **protéger** les populations :\n$$\\text{Risque volcanique} = \\text{Aléa} \\times \\text{Enjeu}$$\n• Un volcan très explosif situé dans un désert inhabité présente un **risque faible** (enjeu nul). Un volcan modéré proche d'une grande ville (ex. Naples et le Vésuve) présente un **risque très élevé**.\n• **Les 4 outils des observatoires volcanologiques** :\n  1. **Sismographes** : enregistrent les nombreux petits séismes provoqués par la remontée du magma qui fracture les roches.\n  2. **Inclinomètres et GPS** : mesurent le **gonflement (déformation)** du cône volcanique sous la pression.\n  3. **Capteurs chimiques & satellites** : analysent la température et la hausse des gaz ($SO_2$, $CO_2$).\n  4. **Cartes d'aléas & plans d'évacuation** : zones interdites, abris, information des habitants."
        }
      ],
      "methode": "**Méthode contrôle SVT (O-S-C) :**\n1. **J'observe** dans le document que… *(citer une donnée chiffrée, un panache, une viscosité, un type de coulée)*.\n2. **Je sais** d'après le cours que… *(ex. un magma riche en silice est visqueux et piège les gaz)*.\n3. **J'en conclus** que… *(ex. il s'agit d'un volcanisme explosif, très dangereux à cause des nuées ardentes)*.",
      "aRetenir": [
        "**Magma** = en profondeur (avec gaz) ; **Lave** = en surface (dégazée).",
        "**Effusif** = magma fluide (pauvre en silice) → coulées de lave ; **Explosif** = magma visqueux (riche en silice) → explosions, cendres et nuées ardentes.",
        "Subduction (Ceinture de feu) → **explosif** ; Dorsales & points chauds (La Réunion) → **effusif**.",
        "Surveillance avant éruption : **séismes + gonflement du sol (GPS/inclinomètres) + émission de gaz**."
      ],
      "pieges": [
        "Ne jamais écrire « la lave est dans la chambre magmatique » : sous terre c'est du **magma** !",
        "Ne pas confondre **coulée de lave** (effusif, relativement lente) et **nuée ardente** (explosif, nuage brûlant ultra-rapide et mortel).",
        "Un fort aléa **sans population** autour (enjeu faible) = **risque faible** !"
      ],
      "miniQuiz": [
        {
          "q": "Qu'est-ce qui rend un magma explosif ?",
          "choix": [
            "Il est très fluide et pauvre en silice",
            "Il est visqueux (riche en silice) et piège les gaz",
            "Il est très froid",
            "Il ne contient aucun gaz"
          ],
          "rep": 1,
          "exp": "La forte viscosité empêche les gaz de s'échapper : la pression augmente jusqu'à l'explosion."
        },
        {
          "q": "Quel est un exemple célèbre de volcan **explosif** français ?",
          "choix": [
            "Piton de la Fournaise (La Réunion)",
            "Montagne Pelée (Martinique)",
            "Kilauea (Hawaï)",
            "Stromboli (effusif calme)"
          ],
          "rep": 1,
          "exp": "La **Montagne Pelée** (Martinique) est un volcan explosif tristement célèbre pour la nuée ardente de 1902."
        }
      ]
    },
    {
      "id": "svt2",
      "matiere": "svt",
      "titre": "Les séismes : failles, ondes et prévention",
      "duree": "12 min",
      "diagram": "seisme",
      "resume": "Comprendre l'origine d'un tremblement de terre, lire un sismogramme, distinguer magnitude et intensité et appliquer les règles parasismiques.",
      "objectifs": [
        "Expliquer comment une faille provoque un séisme par libération brutale d'énergie.",
        "Localiser foyer, épicentre et trajet des ondes sismiques.",
        "Distinguer magnitude (Richter) et intensité (EMS)."
      ],
      "glossaire": [
        {
          "terme": "Faille",
          "def": "Cassure dans les roches rigides le long de laquelle les deux compartiments glissent brutalement."
        },
        {
          "terme": "Foyer",
          "def": "Point précis **en profondeur** où débute la rupture des roches et d'où partent les ondes."
        },
        {
          "terme": "Épicentre",
          "def": "Point situé **à la surface**, à la verticale du foyer : les secousses y sont maximales."
        },
        {
          "terme": "Magnitude",
          "def": "Quantité d'énergie libérée au foyer (échelle de Richter / moment). **Une seule valeur** par séisme."
        },
        {
          "terme": "Intensité",
          "def": "Importance des effets et dégâts ressentis en un lieu donné (échelle EMS 98, de I à XII)."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Naissance d'un séisme",
          "contenu": "En profondeur, les mouvements des plaques exercent en permanence des **contraintes** (forces de compression ou d'étirement) sur les roches. Tant qu'elles résistent, l'énergie s'accumule. Dès que la limite est dépassée, la roche **casse brutalement** le long d'une **faille** : l'énergie accumulée est libérée sous forme d'**ondes sismiques** qui se propagent dans toutes les directions."
        },
        {
          "sousTitre": "2. Foyer, épicentre et enregistrement",
          "contenu": "Les ondes sismiques sont détectées par des **sismographes** (ou sismomètres) qui tracent un **sismogramme**. Plus une station est proche de l'**épicentre**, plus les ondes arrivent **tôt** et avec une grande amplitude. Comparer les heures d'arrivée sur au moins 3 stations permet de localiser précisément l'épicentre."
        },
        {
          "sousTitre": "3. Magnitude vs Intensité",
          "contenu": "• **Magnitude (échelle ouverte de Richter)** : mesure l'**énergie réelle libérée** au foyer. Un séisme de magnitude 7 libère environ **30 fois plus d'énergie** qu'une magnitude 6 !\n• **Intensité (échelle EMS 98)** : évalue les **dégâts en surface** en un lieu précis (elle diminue quand on s'éloigne de l'épicentre)."
        },
        {
          "sousTitre": "4. Prévention et constructions parasismiques",
          "contenu": "Contrairement aux volcans, on **ne peut pas prévoir** la date exacte d'un séisme. La protection repose donc sur :\n• Les **normes parasismiques** (bâtiments souples, fondations renforcées qui absorbent les secousses sans s'effondrer).\n• L'**éducation aux gestes qui sauvent** (se baisser, s'abriter sous un meuble solide, s'éloigner des vitres).\n• Les **systèmes d'alerte rapide** (quelques secondes avant l'arrivée des ondes les plus destructrices)."
        }
      ],
      "methode": "Pour repérer l'**épicentre** sur une carte d'intensités (courbes isoséistes), cherche la zone fermée centrale où l'intensité EMS est la **plus élevée**.",
      "aRetenir": [
        "Rupture des roches le long d'une **faille** → libération d'énergie → **ondes sismiques**.",
        "Un même séisme a **1 seule magnitude**, mais des **intensités variables** selon la distance.",
        "On ne prédit pas la date d'un séisme : on mise sur le **parasismique** et la prévention."
      ],
      "pieges": [
        "Ne pas confondre **foyer** (en profondeur) et **épicentre** (en surface).",
        "Dire qu'un séisme est « dû au volcan » uniquement : la majorité des séismes provient des **frontières de plaques**."
      ],
      "miniQuiz": [
        {
          "q": "Un même séisme peut-il avoir plusieurs magnitudes ?",
          "choix": [
            "Oui, selon la ville",
            "Non, une seule valeur",
            "Oui, une par station",
            "Seulement en mer"
          ],
          "rep": 1,
          "exp": "La magnitude mesure l'énergie libérée au foyer : elle est **unique**."
        },
        {
          "q": "Où débute réellement la rupture des roches ?",
          "choix": [
            "À l'épicentre",
            "Au foyer",
            "Dans l'atmosphère",
            "Au cratère"
          ],
          "rep": 1,
          "exp": "La rupture commence au **foyer**, en profondeur."
        }
      ]
    },
    {
      "id": "svt3",
      "matiere": "svt",
      "titre": "La tectonique des plaques lithosphériques",
      "duree": "13 min",
      "diagram": "plaques",
      "resume": "Découvrir la structure interne du globe (lithosphère / asthénosphère) et les trois grands mouvements de plaques (divergence, subduction, collision).",
      "objectifs": [
        "Différencier lithosphère (rigide) et asthénosphère (ductile).",
        "Expliquer les reliefs créés par divergence, subduction et collision.",
        "Relier les mouvements de plaques aux séismes et aux volcans."
      ],
      "glossaire": [
        {
          "terme": "Lithosphère",
          "def": "Couche externe **rigide** de la Terre (croûte + partie supérieure du manteau), épaisse d'environ 100 km."
        },
        {
          "terme": "Asthénosphère",
          "def": "Couche du manteau située sous la lithosphère, plus chaude et **ductile** (déformable, non liquide)."
        },
        {
          "terme": "Dorsale océanique",
          "def": "Chaîne de volcans sous-marins où deux plaques **s'écartent** et créent de la nouvelle croûte océanique."
        },
        {
          "terme": "Subduction",
          "def": "Plongement d'une plaque **océanique** (plus dense) sous une autre plaque, créant une fosse et des volcans explosifs."
        },
        {
          "terme": "Collision",
          "def": "Affrontement de deux plaques **continentales**, formant une grande chaîne de montagnes."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Une surface découpée en plaques mobiles",
          "contenu": "L'étude de la vitesse des ondes sismiques montre que la Terre externe est organisée en une couche rigide — la **lithosphère** — reposant sur l'**asthénosphère** plus molle (ductile). La lithosphère est découpée en une douzaine de grandes **plaques lithosphériques** qui se déplacent de **quelques centimètres par an** (mesuré par GPS)."
        },
        {
          "sousTitre": "2. Les trois types de frontières actives",
          "contenu": "• **Divergence (écartement)** au niveau des **dorsales océaniques** : du magma basaltique remonte et refroidit pour créer de la **nouvelle lithosphère océanique** → ouverture d'un océan (ex. Atlantique), **volcanisme effusif**.\n• **Convergence par subduction** : la lithosphère océanique, dense et froide, **plonge** dans le manteau → **fosse océanique** profonde, séismes jusqu'à 700 km, **volcanisme explosif** (Andes, Japon).\n• **Convergence par collision** : quand deux continents entrent en contact (aucun ne plonge car peu denses), les roches se plissent et s'empilent → **chaînes de montagnes** (Himalaya, Alpes)."
        },
        {
          "sousTitre": "3. Quel est le moteur des plaques ?",
          "contenu": "L'énergie **thermique interne** de la Terre (issue de la désintégration d'éléments radioactifs dans le manteau) provoque de très lents mouvements de **convection** dans le manteau et entraîne le refroidissement et le plongement des plaques océaniques denses."
        }
      ],
      "aRetenir": [
        "Lithosphère = **rigide** ; Asthénosphère = **ductile** (solide déformable, jamais un océan de lave !).",
        "Dorsale = création de plancher océanique ; Subduction = disparition de plancher océanique + volcans explosifs.",
        "Collision continentale = formation de **montagnes** (ex. Inde contre Eurasie → Himalaya)."
      ],
      "pieges": [
        "Croire que les plaques « flottent sur un océan de magma » : **faux**, le manteau est solide (ductile)."
      ],
      "miniQuiz": [
        {
          "q": "Que forme la collision de deux plaques continentales ?",
          "choix": [
            "Une fosse océanique",
            "Une dorsale",
            "Une chaîne de montagnes",
            "Un point chaud"
          ],
          "rep": 2,
          "exp": "Les roches continentales se plissent et s'élèvent : **chaîne de montagnes**."
        },
        {
          "q": "Dans quel état physique est l'asthénosphère ?",
          "choix": [
            "Liquide (lave)",
            "Gazeux",
            "Solide ductile (déformable)",
            "Solide cassant"
          ],
          "rep": 2,
          "exp": "Elle est **solide mais ductile** (déformable très lentement)."
        }
      ]
    },
    {
      "id": "svt4",
      "matiere": "svt",
      "titre": "Météorologie, climats et changement climatique",
      "duree": "11 min",
      "resume": "Différencier météo et climat, comprendre la circulation des vents/océans, l'effet de serre et les impacts du réchauffement.",
      "objectifs": [
        "Distinguer météo (court terme) et climat (moyenne ≥ 30 ans).",
        "Expliquer l'effet de serre naturel et son renforcement par les activités humaines.",
        "Identifier les conséquences actuelles et les leviers d'action."
      ],
      "glossaire": [
        {
          "terme": "Météorologie",
          "def": "Étude du temps local sur une **courte durée** (heures à quelques jours)."
        },
        {
          "terme": "Climat",
          "def": "Moyenne des conditions météorologiques d'une région sur au moins **30 ans**."
        },
        {
          "terme": "Effet de serre",
          "def": "Phénomène naturel par lequel certains gaz ($CO_2$, $CH_4$, $H_2O$) retiennent une partie de la chaleur émise par la Terre."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Zones climatiques & mouvements d'air",
          "contenu": "À cause de la **forme sphérique** de la Terre, l'énergie solaire est plus concentrée à l'**équateur** qu'aux **pôles**. Cette différence de température met en mouvement les **masses d'air (vents)** et les **courants marins**, répartissant la chaleur autour du globe et façonnant les grandes zones climatiques (polaire, tempérée, intertropicale)."
        },
        {
          "sousTitre": "2. Effet de serre naturel vs anthropique",
          "contenu": "Sans effet de serre naturel, la température moyenne sur Terre serait de **$-18\\,^\\circ\\text{C}$** au lieu de **$+15\\,^\\circ\\text{C}$** : il est donc indispensable à la vie ! Cependant, depuis la révolution industrielle, la combustion du **charbon, du pétrole et du gaz**, l'élevage intensif et la déforestation libèrent massivement du **$CO_2$** et du **$CH_4$**, ce qui **amplifie** l'effet de serre et réchauffe rapidement la planète."
        },
        {
          "sousTitre": "3. Conséquences et solutions",
          "contenu": "Fonte des glaciers et banquise, dilatation thermique de l'eau (**hausse du niveau marin**), canicules, sécheresses et pluies extrêmes plus fréquentes. Solutions : sobriété énergétique, énergies renouvelables/bas-carbone, protection des forêts, transports doux et adaptation des villes."
        }
      ],
      "aRetenir": [
        "Météo = temps du jour ; Climat = tendance moyenne sur **≥ 30 ans**.",
        "L'effet de serre naturel est **vital** ; c'est son excès humain qui cause le réchauffement."
      ],
      "pieges": [
        "Ne pas confondre **trou dans la couche d'ozone** et **effet de serre** : ce sont deux phénomènes différents !"
      ],
      "miniQuiz": [
        {
          "q": "Sur quelle durée minimale définit-on un climat ?",
          "choix": [
            "1 semaine",
            "1 an",
            "10 ans",
            "30 ans"
          ],
          "rep": 3,
          "exp": "Un climat se définit par des moyennes sur au moins **30 ans**."
        },
        {
          "q": "Sans effet de serre naturel, la température moyenne sur Terre serait proche de :",
          "choix": [
            "+30 °C",
            "+15 °C",
            "0 °C",
            "-18 °C"
          ],
          "rep": 3,
          "exp": "Sans effet de serre, la planète serait gelée autour de **$-18\\,^\\circ\\text{C}$**."
        }
      ]
    },
    {
      "id": "svt5",
      "matiere": "svt",
      "titre": "Digestion, respiration et circulation sanguine",
      "duree": "12 min",
      "resume": "Comment nos organes reçoivent nutriments et dioxygène ($O_2$) grâce aux surfaces d'échange et au système cardiovasculaire.",
      "objectifs": [
        "Distinguer aliments, nutriments et rôle des enzymes digestives.",
        "Décrire l'absorption intestinale et les échanges gazeux pulmonaires.",
        "Relier le rôle du cœur et des vaisseaux aux besoins des organes."
      ],
      "glossaire": [
        {
          "terme": "Nutriments",
          "def": "Petites molécules solubles (glucose, acides aminés…) issues de la digestion des aliments et capables de passer dans le sang."
        },
        {
          "terme": "Enzyme digestive",
          "def": "Substance chimique (« ciseaux biologiques ») qui accélère la transformation des aliments en nutriments."
        },
        {
          "terme": "Villosité intestinale",
          "def": "Repli microscopique de la paroi de l'intestin grêle augmentant la surface d'absorption vers le sang."
        },
        {
          "terme": "Alvéole pulmonaire",
          "def": "Minuscule sac au bout des bronchioles où le $O_2$ entre dans le sang et le $CO_2$ en sort."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. De l'aliment au nutriment (digestion)",
          "contenu": "Dans le tube digestif (bouche → œsophage → estomac → intestin grêle), les aliments subissent une action **mécanique** (mastication, brassage) et **chimique** grâce aux **enzymes digestives**. Les nutriments obtenus traversent ensuite la paroi très fine et très vascularisée des **villosités de l'intestin grêle** : c'est l'**absorption intestinale**."
        },
        {
          "sousTitre": "2. Approvisionnement en dioxygène",
          "contenu": "L'air inspiré arrive jusqu'aux **alvéoles pulmonaires**. Leur grande surface, leur paroi très fine et leur richesse en capillaires permettent un passage rapide du **$O_2$ vers le sang** et du **$CO_2$ vers l'air expiré**."
        },
        {
          "sousTitre": "3. Circulation et besoins des organes",
          "contenu": "Le **cœur** (muscle creux) pompe le sang dans un circuit fermé : **artères** (du cœur vers les organes), **capillaires** (zone d'échanges avec les cellules) et **veines** (retour vers le cœur). Dans chaque organe, le glucose et le $O_2$ réagissent pour libérer de l'**énergie** et produisent du $CO_2$."
        }
      ],
      "aRetenir": [
        "Alvéoles pulmonaires et villosités intestinales partagent 3 atouts : **grande surface, paroi très fine, forte vascularisation**.",
        "Les organes consomment **nutriments + $O_2$** et rejettent des déchets (**$CO_2$**)."
      ],
      "pieges": [
        "Ne jamais écrire que les aliments « passent tels quels » dans le sang : ce sont les **nutriments**."
      ],
      "miniQuiz": [
        {
          "q": "Quel est le rôle des enzymes digestives ?",
          "choix": [
            "Transporter l'oxygène",
            "Transformer chimiquement les aliments en nutriments",
            "Pomper le sang",
            "Contracter les muscles"
          ],
          "rep": 1,
          "exp": "Les enzymes découpent les grosses molécules alimentaires en nutriments solubles."
        },
        {
          "q": "Où a lieu l'absorption des nutriments dans le sang ?",
          "choix": [
            "Dans la bouche",
            "Dans l'estomac",
            "Dans les villosités de l'intestin grêle",
            "Dans la trachée"
          ],
          "rep": 2,
          "exp": "L'essentiel de l'absorption se fait dans l'**intestin grêle**."
        }
      ]
    },
    {
      "id": "svt6",
      "matiere": "svt",
      "titre": "Le système nerveux et la commande du mouvement",
      "duree": "12 min",
      "diagram": "nerveux",
      "resume": "Chaîne de commande du mouvement volontaire, rôle des neurones/synapses et effets des substances ou du manque de sommeil.",
      "objectifs": [
        "Construire le schéma de la commande nerveuse du stimulus à l'action.",
        "Expliquer la transmission du message nerveux au niveau d'une synapse.",
        "Identifier les facteurs qui perturbent le temps de réaction."
      ],
      "glossaire": [
        {
          "terme": "Neurone",
          "def": "Cellule nerveuse spécialisée capable de conduire un message nerveux (électrique le long de sa fibre)."
        },
        {
          "terme": "Synapse",
          "def": "Zone de jonction entre deux neurones où le message passe sous forme **chimique** (neurotransmetteurs)."
        },
        {
          "terme": "Temps de réaction",
          "def": "Durée entre la perception d'un stimulus (signal) et le début de la réponse musculaire."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Chaîne de commande d'un mouvement",
          "contenu": "1. **Stimulus** (signal visuel, sonore, tactile…)\n2. **Organe sensoriel / récepteur** (œil, oreille, peau) → crée un message nerveux **sensitif**.\n3. **Nerf sensitif** → transporte le message vers le **centre nerveux** (cerveau ou moelle épinière).\n4. **Centre nerveux** → intègre et analyse l'information, puis élabore un message nerveux **moteur**.\n5. **Nerf moteur** → conduit l'ordre jusqu'aux **muscles (organes effecteurs)** qui se contractent."
        },
        {
          "sousTitre": "2. Neurones et transmission synaptique",
          "contenu": "Le système nerveux est constitué de milliards de **neurones**. Le long d'un neurone, le message est **électrique**. Mais entre deux neurones, il existe un minuscule espace appelé **synapse** : le neurone émetteur libère des messagers **chimiques** (neurotransmetteurs) qui se fixent sur le neurone suivant et déclenchent un nouveau message électrique."
        },
        {
          "sousTitre": "3. Perturbations du système nerveux",
          "contenu": "Certaines substances (alcool, cannabis, tabac, médicaments sédatifs) et habitudes (manque de sommeil, fatigue, écrans tardifs, bruit intense) **perturbent les synapses**, **allongent le temps de réaction**, diminuent la vigilance et augmentent le risque d'accident."
        }
      ],
      "aRetenir": [
        "Message **électrique** le long du neurone ; message **chimique** au niveau de la **synapse**.",
        "Ordre immuable : **Récepteur → Nerf sensitif → Centre nerveux → Nerf moteur → Muscle**."
      ],
      "pieges": [
        "Ne pas inverser nerf **sensitif** (vers le cerveau) et nerf **moteur** (du cerveau vers le muscle)."
      ],
      "miniQuiz": [
        {
          "q": "Sous quelle forme le message franchit-il une synapse ?",
          "choix": [
            "Thermique",
            "Chimique (neurotransmetteurs)",
            "Lumineuse",
            "Magnétique"
          ],
          "rep": 1,
          "exp": "Au niveau de la synapse, le message devient **chimique** grâce aux neurotransmetteurs."
        },
        {
          "q": "Quel est l'effet de l'alcool sur le temps de réaction ?",
          "choix": [
            "Il le raccourcit",
            "Il l'allonge",
            "Aucun effet",
            "Il le divise par deux"
          ],
          "rep": 1,
          "exp": "L'alcool ralentit la transmission synaptique et **allonge** le temps de réaction."
        }
      ]
    },
    {
      "id": "svt7",
      "matiere": "svt",
      "titre": "Puberté, reproduction humaine et contraception",
      "duree": "11 min",
      "resume": "Déclenchement hormonal de la puberté, cycle menstruel, fécondation, contraception et prévention des IST.",
      "objectifs": [
        "Expliquer le rôle des hormones dans le déclenchement de la puberté.",
        "Décrire les étapes de la fécondation à la nidation.",
        "Comparer les moyens de contraception et savoir lequel protège des IST."
      ],
      "glossaire": [
        {
          "terme": "Hormone",
          "def": "Messager chimique fabriqué par un organe, transporté par le **sang**, qui agit sur un organe cible."
        },
        {
          "terme": "Fécondation",
          "def": "Fusion d'un spermatozoïde et d'un ovule aboutissant à une **cellule-œuf** (interne, dans une trompe)."
        },
        {
          "terme": "Nidation",
          "def": "Implantation du jeune embryon dans la muqueuse de l'**utérus**."
        },
        {
          "terme": "IST",
          "def": "Infection Sexuellement Transmissible (bactérie ou virus)."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Hormones et puberté",
          "contenu": "À la puberté, une zone du cerveau (l'hypophyse) libère des **hormones cérébrales** dans le sang qui activent les organes reproducteurs :\n• Chez le garçon : les **testicules** produisent la **testostérone** et fabriquent des **spermatozoïdes** en continu.\n• Chez la fille : les **ovaires** produisent **œstrogènes et progestérone**, déclenchent le **cycle menstruel** (~28 jours, ovulation vers le 14e jour) et préparent la muqueuse utérine."
        },
        {
          "sousTitre": "2. Fécondation et début de grossesse",
          "contenu": "La **fécondation** a lieu dans la partie supérieure d'une **trompe utérine**. La **cellule-œuf** formée se divise rapidement pour former un **embryon**, qui descend s'implanter dans la paroi de l'utérus : c'est la **nidation** (absence de règles = signe possible de grossesse)."
        },
        {
          "sousTitre": "3. Contraception et protection contre les IST",
          "contenu": "• Contraceptions **hormonales** (pilule, implant, patch) : bloquent l'ovulation ou épaississent la glaire cervicale.\n• Contraceptions **mécaniques** : préservatif masculin/féminin (empêche la rencontre des gamètes), stérilet/DIU.\n• **Règle essentielle** : seul le **préservatif** protège à la fois d'une grossesse **et des IST**."
        }
      ],
      "aRetenir": [
        "Une hormone circule toujours par le **sang**.",
        "Ovulation ≈ 14e jour d'un cycle de 28 jours ; fécondation dans une **trompe** ; nidation dans l'**utérus**.",
        "Seul le **préservatif** protège contre les IST."
      ],
      "pieges": [
        "Croire que la pilule protège des IST : **faux**, elle protège uniquement d'une grossesse."
      ],
      "miniQuiz": [
        {
          "q": "Par quel moyen les hormones rejoignent-elles leur organe cible ?",
          "choix": [
            "Les nerfs",
            "Le sang",
            "La lymphe uniquement",
            "L'air inspiré"
          ],
          "rep": 1,
          "exp": "Les hormones voyagent dans la circulation **sanguine**."
        },
        {
          "q": "Où se déroule la fécondation chez l'être humain ?",
          "choix": [
            "Dans l'ovaire",
            "Dans une trompe utérine",
            "Dans le vagin",
            "À l'extérieur du corps"
          ],
          "rep": 1,
          "exp": "La fécondation a lieu dans une **trompe**."
        }
      ]
    },
    {
      "id": "svt8",
      "matiere": "svt",
      "titre": "Génétique, microbiote et système immunitaire",
      "duree": "12 min",
      "resume": "ADN, chromosomes, gènes et allèles ; microbiote utile vs pathogènes ; phagocytose, anticorps, vaccination et antibiotiques.",
      "objectifs": [
        "Hiérarchiser cellule → noyau → chromosome → ADN → gène → allèle.",
        "Distinguer contamination, infection et rôle du microbiote.",
        "Différencier défense rapide (phagocytose) et spécifique (lymphocytes B/T) ainsi que vaccin vs antibiotique."
      ],
      "glossaire": [
        {
          "terme": "Chromosome",
          "def": "Filament d'**ADN** présent dans le noyau des cellules : **46 chromosomes** (23 paires) dans une cellule humaine normale."
        },
        {
          "terme": "Gène & Allèle",
          "def": "Un **gène** porte l'information d'un caractère ; ses différentes versions sont les **allèles**."
        },
        {
          "terme": "Microbiote",
          "def": "Ensemble des micro-organismes **bénéfiques** vivant sur et dans notre corps (peau, intestin)."
        },
        {
          "terme": "Anticorps",
          "def": "Molécule en forme de Y fabriquée par les **lymphocytes B** pour neutraliser un antigène précis."
        }
      ],
      "sections": [
        {
          "sousTitre": "1. Bases de génétique",
          "contenu": "Chaque cellule humaine (sauf les gamètes) possède **46 chromosomes** organisés en **23 paires** (22 paires + **XX** chez la femme ou **XY** chez l'homme). Chaque chromosome contient de l'**ADN** portant de nombreux **gènes** (ex. groupe sanguin). Un gène peut exister en plusieurs versions appelées **allèles** (A, B, O), ce qui explique la diversité des individus."
        },
        {
          "sousTitre": "2. Micro-organismes, contamination et infection",
          "contenu": "Tous les microbes ne sont pas dangereux : le **microbiote** nous protège et aide à la digestion. Seuls les micro-organismes **pathogènes** provoquent des maladies : leur entrée dans le corps est la **contamination**, et leur multiplication est l'**infection**."
        },
        {
          "sousTitre": "3. Défenses immunitaires, vaccins et antibiotiques",
          "contenu": "• **Phagocytose** (rapide, non spécifique) : des globules blancs (phagocytes) ingèrent et digèrent les microbes.\n• **Réaction spécifique** (plus lente, ciblée) : les **lymphocytes B** fabriquent des **anticorps** qui neutralisent les antigènes ; les **lymphocytes T** détruisent les cellules infectées par un virus.\n• **Vaccination** : crée des **cellules mémoire** pour une réaction ultra-rapide en cas de vraie rencontre.\n• **Antibiotiques** : détruisent **uniquement les bactéries**, jamais les virus !"
        }
      ],
      "aRetenir": [
        "Cellule normale : **46 chromosomes** ; gamète (ovule/spermatozoïde) : **23 chromosomes**.",
        "Contamination = entrée du microbe ; Infection = multiplication.",
        "Antibiotiques = **bactéries uniquement** ; Vaccin = prévention (mémoire immunitaire)."
      ],
      "pieges": [
        "Ne pas confondre **antigène** (porté par le microbe) et **anticorps** (fabriqué par nos lymphocytes B)."
      ],
      "miniQuiz": [
        {
          "q": "Quels globules blancs produisent les anticorps ?",
          "choix": [
            "Globules rouges",
            "Phagocytes",
            "Lymphocytes B",
            "Plaquettes"
          ],
          "rep": 2,
          "exp": "Les **lymphocytes B** sécrètent les anticorps spécifiques."
        },
        {
          "q": "Quelle est la paire de chromosomes sexuels chez un garçon ?",
          "choix": [
            "XX",
            "XY",
            "YY",
            "23"
          ],
          "rep": 1,
          "exp": "XX = femme ; **XY** = homme."
        }
      ]
    }
  ],
  "flashcards": [
    {
      "id": "fc_m1",
      "matiere": "maths",
      "theme": "Relatifs",
      "question": "Quel est le signe du produit de 5 nombres relatifs négatifs et 3 positifs ?",
      "reponse": "NÉGATIF, car il y a 5 facteurs négatifs et 5 est un nombre impair."
    },
    {
      "id": "fc_m2",
      "matiere": "maths",
      "theme": "Puissances",
      "question": "Quelle est la différence entre $(-4)^2$ et $-4^2$ ?",
      "reponse": "$(-4)^2 = (-4)\\times(-4) = 16$, alors que $-4^2 = -(4\\times 4) = -16$."
    },
    {
      "id": "fc_m3",
      "matiere": "maths",
      "theme": "Fractions",
      "question": "Comment divise-t-on $\\frac{a}{b}$ par $\\frac{c}{d}$ ($c\\neq 0$) ?",
      "reponse": "On multiplie par l'inverse : $\\frac{a}{b} \\times \\frac{d}{c}$."
    },
    {
      "id": "fc_m4",
      "matiere": "maths",
      "theme": "Écriture scientifique",
      "question": "Donne l'écriture scientifique de $0{,}0045$ et de $72\\,000$.",
      "reponse": "$0{,}0045 = 4{,}5 \\times 10^{-3}$ et $72\\,000 = 7{,}2 \\times 10^4$."
    },
    {
      "id": "fc_m5",
      "matiere": "maths",
      "theme": "Calcul littéral",
      "question": "Développe et réduis $(x - 3)(x + 7)$.",
      "reponse": "$x^2 + 7x - 3x - 21 = x^2 + 4x - 21$."
    },
    {
      "id": "fc_m6",
      "matiere": "maths",
      "theme": "Équations",
      "question": "Résous $4x - 5 = 11$.",
      "reponse": "$4x = 16 \\Rightarrow x = 4$."
    },
    {
      "id": "fc_m7",
      "matiere": "maths",
      "theme": "Pythagore",
      "question": "Un triangle a pour côtés 5 cm, 12 cm et 13 cm. Est-il rectangle ?",
      "reponse": "OUI : $13^2 = 169$ et $5^2 + 12^2 = 25 + 144 = 169$. D'après la réciproque de Pythagore, il est rectangle."
    },
    {
      "id": "fc_m8",
      "matiere": "maths",
      "theme": "Cosinus",
      "question": "Quelle est la formule du cosinus d'un angle aigu dans un triangle rectangle ?",
      "reponse": "$\\cos(\\text{angle}) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$."
    },
    {
      "id": "fc_m9",
      "matiere": "maths",
      "theme": "Vitesses",
      "question": "Comment convertit-on $72\\text{ km/h}$ en m/s ?",
      "reponse": "On divise par $3{,}6$ : $72 \\div 3{,}6 = 20\\text{ m/s}$."
    },
    {
      "id": "fc_m10",
      "matiere": "maths",
      "theme": "Statistiques",
      "question": "Quelle est la médiane de la série : 8, 15, 10, 12, 19 ?",
      "reponse": "On range dans l'ordre croissant : 8, 10, **12**, 15, 19 → médiane = **12**."
    },
    {
      "id": "fc_f1",
      "matiere": "francais",
      "theme": "Versification",
      "question": "Combien de syllabes compte un alexandrin, un décasyllabe et un octosyllabe ?",
      "reponse": "Alexandrin : 12 syllabes ; décasyllabe : 10 ; octosyllabe : 8."
    },
    {
      "id": "fc_f2",
      "matiere": "francais",
      "theme": "Rimes",
      "question": "Quelle est la disposition des rimes embrassées, croisées et plates ?",
      "reponse": "Plates : AABB ; croisées : ABAB ; embrassées : ABBA."
    },
    {
      "id": "fc_f3",
      "matiere": "francais",
      "theme": "Figures de style",
      "question": "Quelle est la différence entre comparaison et métaphore ?",
      "reponse": "La comparaison utilise un outil (comme, tel, semblable à) ; la métaphore rapproche sans outil."
    },
    {
      "id": "fc_f4",
      "matiere": "francais",
      "theme": "Réalisme",
      "question": "Qu'appelle-t-on la « chute » d'une nouvelle ?",
      "reponse": "Une fin brusque et surprenante qui éclaire ou renverse tout le sens du récit."
    },
    {
      "id": "fc_f5",
      "matiere": "francais",
      "theme": "Fantastique",
      "question": "Qu'est-ce qui distingue le fantastique du merveilleux ?",
      "reponse": "Dans le merveilleux, le surnaturel est accepté comme normal. Dans le fantastique, il surgit dans le réel et crée doute et angoisse."
    },
    {
      "id": "fc_f6",
      "matiere": "francais",
      "theme": "Points de vue",
      "question": "Quel point de vue narratif montre les pensées de tous les personnages ?",
      "reponse": "Le point de vue **omniscient** (ou zéro)."
    },
    {
      "id": "fc_f7",
      "matiere": "francais",
      "theme": "Voix passive",
      "question": "À quel temps est « La lettre fut écrite par Léa » ?",
      "reponse": "Au **passé simple** à la **voix passive** (car l'auxiliaire « fut » est au passé simple)."
    },
    {
      "id": "fc_f8",
      "matiere": "francais",
      "theme": "Discours indirect",
      "question": "Transpose : Il dit : « Je viendrai demain. » (au passé)",
      "reponse": "Il dit qu'il **viendrait le lendemain** (futur → conditionnel présent)."
    },
    {
      "id": "fc_f9",
      "matiere": "francais",
      "theme": "Modes verbaux",
      "question": "Quel mode emploie-t-on après « bien que » et après « après que » ?",
      "reponse": "Après « bien que » → **subjonctif** ; après « après que » → **indicatif**."
    },
    {
      "id": "fc_f10",
      "matiere": "francais",
      "theme": "Accords",
      "question": "Accord : « Les livres que j'ai (lu / lus) étaient passionnants. »",
      "reponse": "**lus** : avec l'auxiliaire *avoir*, le participe passé s'accorde avec le COD « les livres » (repris par « que ») placé avant."
    },
    {
      "id": "fc_hg1",
      "matiere": "histoire_geo",
      "theme": "Lumières",
      "question": "Quel principe politique défend Montesquieu dans De l'esprit des lois ?",
      "reponse": "La **séparation des pouvoirs** (exécutif, législatif, judiciaire) pour éviter la tyrannie."
    },
    {
      "id": "fc_hg2",
      "matiere": "histoire_geo",
      "theme": "Esclavage",
      "question": "En quelle année l'esclavage est-il définitivement aboli en France ?",
      "reponse": "En **1848** (décret porté par Victor Schœlcher sous la IIe République)."
    },
    {
      "id": "fc_hg3",
      "matiere": "histoire_geo",
      "theme": "1789",
      "question": "Que se passe-t-il le 4 août et le 26 août 1789 ?",
      "reponse": "4 août : abolition des privilèges. 26 août : adoption de la Déclaration des Droits de l'Homme et du Citoyen (DDHC)."
    },
    {
      "id": "fc_hg4",
      "matiere": "histoire_geo",
      "theme": "République",
      "question": "En quelle année est proclamée la Ire République en France ?",
      "reponse": "En **septembre 1792** (après la chute de la monarchie le 10 août 1792)."
    },
    {
      "id": "fc_hg5",
      "matiere": "histoire_geo",
      "theme": "IIIe République",
      "question": "Que garantissent les lois Jules Ferry (1881–1882) ?",
      "reponse": "L'école primaire **gratuite, laïque et obligatoire**."
    },
    {
      "id": "fc_hg6",
      "matiere": "histoire_geo",
      "theme": "Laïcité",
      "question": "Quelle est la date de la loi de séparation des Églises et de l'État ?",
      "reponse": "Le **9 décembre 1905**."
    },
    {
      "id": "fc_hg7",
      "matiere": "histoire_geo",
      "theme": "Géo — Villes",
      "question": "Qu'est-ce que la métropolisation ?",
      "reponse": "La concentration des populations, des richesses et des fonctions de commandement dans les plus grandes villes."
    },
    {
      "id": "fc_hg8",
      "matiere": "histoire_geo",
      "theme": "Géo — Mers",
      "question": "Que signifie le sigle ZEE et quelle est son étendue ?",
      "reponse": "Zone Économique Exclusive, jusqu'à **200 milles marins** des côtes (ressources maritimes exclusives)."
    },
    {
      "id": "fc_hg9",
      "matiere": "histoire_geo",
      "theme": "EMC — Justice",
      "question": "Quel tribunal juge les contraventions, les délits et les crimes ?",
      "reponse": "Contraventions : tribunal de police ; Délits : tribunal correctionnel ; Crimes : cour d'assises."
    },
    {
      "id": "fc_hg10",
      "matiere": "histoire_geo",
      "theme": "EMC — Principes",
      "question": "Qu'est-ce que la présomption d'innocence ?",
      "reponse": "Toute personne accusée est considérée comme innocente tant que sa culpabilité n'a pas été définitivement prouvée par la justice."
    },
    {
      "id": "fc_pc1",
      "matiere": "physique",
      "theme": "Air",
      "question": "Quelle est la composition approximative de l'air ?",
      "reponse": "78 % de diazote ($N_2$), 21 % de dioxygène ($O_2$) et 1 % d'autres gaz."
    },
    {
      "id": "fc_pc2",
      "matiere": "physique",
      "theme": "Molécules",
      "question": "Donne les formules de l'eau, du dioxyde de carbone et du méthane.",
      "reponse": "Eau : $H_2O$ ; dioxyde de carbone : $CO_2$ ; méthane : $CH_4$."
    },
    {
      "id": "fc_pc3",
      "matiere": "physique",
      "theme": "Tests chimiques",
      "question": "Comment identifie-t-on le dioxyde de carbone ($CO_2$) ?",
      "reponse": "Il **trouble l'eau de chaux**."
    },
    {
      "id": "fc_pc4",
      "matiere": "physique",
      "theme": "Combustions",
      "question": "Quel gaz très toxique se forme lors d'une combustion incomplète ?",
      "reponse": "Le **monoxyde de carbone ($CO$)** (inodore, incolore, mortel)."
    },
    {
      "id": "fc_pc5",
      "matiere": "physique",
      "theme": "Masse volumique",
      "question": "Écris la formule de la masse volumique et la valeur pour l'eau.",
      "reponse": "$\\rho = \\frac{m}{V}$. Pour l'eau : $\\rho_{\\text{eau}} = 1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$."
    },
    {
      "id": "fc_pc6",
      "matiere": "physique",
      "theme": "Flottabilité",
      "question": "Un objet de masse volumique $0{,}8\\text{ g/cm}^3$ flotte-t-il ou coule-t-il dans l'eau ?",
      "reponse": "Il **flotte**, car $0{,}8 < 1\\text{ g/cm}^3$."
    },
    {
      "id": "fc_pc7",
      "matiere": "physique",
      "theme": "Mesures",
      "question": "Comment branche-t-on un ampèremètre et un voltmètre ?",
      "reponse": "Ampèremètre en **série** (mesure $I$ en A) ; voltmètre en **dérivation** (mesure $U$ en V)."
    },
    {
      "id": "fc_pc8",
      "matiere": "physique",
      "theme": "Circuits",
      "question": "Dans un circuit en dérivation, quelle grandeur est identique aux bornes de chaque branche ?",
      "reponse": "La **tension $U$** (loi d'unicité des tensions)."
    },
    {
      "id": "fc_pc9",
      "matiere": "physique",
      "theme": "Loi d'Ohm",
      "question": "Si $R = 50\\,\\Omega$ et $I = 200\\text{ mA}$, que vaut $U$ ?",
      "reponse": "$I = 0{,}2\\text{ A}$, donc $U = R \\times I = 50 \\times 0{,}2 = 10\\text{ V}$."
    },
    {
      "id": "fc_pc10",
      "matiere": "physique",
      "theme": "Son & Lumière",
      "question": "Quelles sont les vitesses de la lumière et du son dans l'air ?",
      "reponse": "Lumière : $\\approx 300\\,000\\text{ km/s}$ (se propage dans le vide). Son : $\\approx 340\\text{ m/s}$ (ne se propage PAS dans le vide)."
    },
    {
      "id": "fc_svt1",
      "matiere": "svt",
      "theme": "Séismes",
      "question": "Quelle est la différence entre foyer et épicentre d'un séisme ?",
      "reponse": "Le **foyer** est le lieu de rupture des roches en profondeur ; l'**épicentre** est le point en surface juste au-dessus."
    },
    {
      "id": "fc_svt2",
      "matiere": "svt",
      "theme": "Volcans",
      "question": "Quel type de volcan produit des nuées ardentes et un magma visqueux ?",
      "reponse": "Un volcan **explosif**."
    },
    {
      "id": "fc_svt3",
      "matiere": "svt",
      "theme": "Plaques",
      "question": "Que se passe-t-il au niveau d'une dorsale océanique ?",
      "reponse": "Deux plaques s'écartent (**divergence**) : du magma remonte et forme de la nouvelle croûte océanique."
    },
    {
      "id": "fc_svt4",
      "matiere": "svt",
      "theme": "Climat",
      "question": "Quelle est la différence entre météo et climat ?",
      "reponse": "Météo = état de l'atmosphère sur un temps court (jours). Climat = moyenne sur une longue durée (au moins 30 ans)."
    },
    {
      "id": "fc_svt5",
      "matiere": "svt",
      "theme": "Nutrition",
      "question": "Où les nutriments passent-ils dans le sang ?",
      "reponse": "Au niveau des **villosités de l'intestin grêle** (absorption intestinale)."
    },
    {
      "id": "fc_svt6",
      "matiere": "svt",
      "theme": "Système nerveux",
      "question": "Comment appelle-t-on la zone de communication entre deux neurones ?",
      "reponse": "Une **synapse** (communication par messagers chimiques)."
    },
    {
      "id": "fc_svt7",
      "matiere": "svt",
      "theme": "Génétique",
      "question": "Combien de chromosomes contient une cellule humaine normale et un gamète ?",
      "reponse": "Cellule normale : **46** (23 paires). Gamète (ovule/spermatozoïde) : **23**."
    },
    {
      "id": "fc_svt8",
      "matiere": "svt",
      "theme": "Génétique",
      "question": "Qu'est-ce qu'un allèle ?",
      "reponse": "C'est une **version différente d'un même gène** (ex. allèle A, B ou O pour le groupe sanguin)."
    },
    {
      "id": "fc_svt9",
      "matiere": "svt",
      "theme": "Immunité",
      "question": "Quelle est la différence entre contamination et infection ?",
      "reponse": "Contamination : pénétration du microbe dans l'organisme. Infection : sa multiplication."
    },
    {
      "id": "fc_svt10",
      "matiere": "svt",
      "theme": "Médicaments",
      "question": "Contre quel type de microbe agissent les antibiotiques ?",
      "reponse": "Uniquement contre les **bactéries** (jamais contre les virus !)."
    },
    {
      "id": "fc_en1",
      "matiere": "anglais",
      "theme": "Verbes irréguliers",
      "question": "Donne le prétérit et le participe passé de : go / see / take.",
      "reponse": "go – went – gone ; see – saw – seen ; take – took – taken."
    },
    {
      "id": "fc_en2",
      "matiere": "anglais",
      "theme": "Verbes irréguliers",
      "question": "Donne le prétérit et le participe passé de : buy / write / speak.",
      "reponse": "buy – bought – bought ; write – wrote – written ; speak – spoke – spoken."
    },
    {
      "id": "fc_en3",
      "matiere": "anglais",
      "theme": "Prétérit",
      "question": "Corrige : « Yesterday, I didn't went to school. »",
      "reponse": "« Yesterday, I **didn't go** to school. » (BV après `didn't`)."
    },
    {
      "id": "fc_en4",
      "matiere": "anglais",
      "theme": "Past continuous",
      "question": "Traduis : « Je dormais quand le téléphone a sonné. »",
      "reponse": "« I **was sleeping** when the phone **rang**. »"
    },
    {
      "id": "fc_en5",
      "matiere": "anglais",
      "theme": "Present Perfect",
      "question": "Choisis *since* ou *for* : ___ 2021 / ___ five years.",
      "reponse": "**since** 2021 (point de départ) / **for** five years (durée)."
    },
    {
      "id": "fc_en6",
      "matiere": "anglais",
      "theme": "Comparatif",
      "question": "Donne le comparatif et le superlatif de *good* et *bad*.",
      "reponse": "good → better → the best ; bad → worse → the worst."
    },
    {
      "id": "fc_en7",
      "matiere": "anglais",
      "theme": "Comparatif",
      "question": "Traduis : « Ce livre est plus intéressant que le film. »",
      "reponse": "« This book is **more interesting than** the movie. »"
    },
    {
      "id": "fc_en8",
      "matiere": "anglais",
      "theme": "Futur",
      "question": "Quelle est la différence entre *will* et *be going to* ?",
      "reponse": "*will* : décision spontanée / prédiction ; *be going to* : intention prévue ou preuve visible."
    },
    {
      "id": "fc_en9",
      "matiere": "anglais",
      "theme": "Modaux",
      "question": "Quelle est la différence entre *mustn't* et *don't have to* ?",
      "reponse": "*mustn't* = interdiction ; *don't have to* = pas d'obligation (ce n'est pas obligatoire)."
    },
    {
      "id": "fc_en10",
      "matiere": "anglais",
      "theme": "Connecteurs",
      "question": "Donne 3 connecteurs pour exprimer l'opposition en anglais.",
      "reponse": "*However* (cependant), *Although* (bien que), *Whereas* (alors que), *But* (mais)."
    },
    {
      "id": "fc_svt11",
      "matiere": "svt",
      "theme": "Volcans",
      "question": "Quelle est la différence précise entre **magma** et **lave** ?",
      "reponse": "Le **magma** est sous terre et contient des gaz dissous ; la **lave** est le magma arrivé en surface, **dégazé**."
    },
    {
      "id": "fc_svt12",
      "matiere": "svt",
      "theme": "Volcans",
      "question": "Quelle substance chimique rend un magma très visqueux et donc explosif ?",
      "reponse": "La **silice ($SiO_2$)** : plus le magma est riche en silice, plus il est visqueux et piège les gaz."
    },
    {
      "id": "fc_svt13",
      "matiere": "svt",
      "theme": "Volcans",
      "question": "Qu'est-ce qu'une **nuée ardente** ?",
      "reponse": "Un nuage brûlant (400–800 °C) de gaz, cendres et blocs rocheux dévalant les pentes d'un volcan explosif à très grande vitesse."
    },
    {
      "id": "fc_svt14",
      "matiere": "svt",
      "theme": "Volcans",
      "question": "Compare le **Piton de la Fournaise** et la **Montagne Pelée**.",
      "reponse": "Piton de la Fournaise (La Réunion) : **effusif** (point chaud, lave fluide). Montagne Pelée (Martinique) : **explosif** (subduction, nuées ardentes)."
    },
    {
      "id": "fc_svt15",
      "matiere": "svt",
      "theme": "Volcans — Risques",
      "question": "Comment calcule-t-on un **risque volcanique** ?",
      "reponse": "$\\text{Risque} = \\text{Aléa} \\times \\text{Enjeu}$ (probabilité de l'éruption × populations et biens exposés)."
    },
    {
      "id": "fc_svt16",
      "matiere": "svt",
      "theme": "Volcans — Surveillance",
      "question": "Cite 3 signes suivis par les observatoires pour prévoir une éruption.",
      "reponse": "1. Petits **séismes** (sismographes) ; 2. **Gonflement** du volcan (inclinomètres/GPS) ; 3. Émissions de **gaz** ($SO_2$, $CO_2$) et chaleur."
    },
    {
      "id": "fc_svt17",
      "matiere": "svt",
      "theme": "Séismes",
      "question": "Différence entre **magnitude** et **intensité** d'un séisme ?",
      "reponse": "Magnitude (Richter) = énergie libérée (**1 seule valeur**). Intensité (EMS) = dégâts ressentis en surface (**varie selon le lieu**)."
    },
    {
      "id": "fc_svt18",
      "matiere": "svt",
      "theme": "Plaques",
      "question": "Quelle est la différence entre **lithosphère** et **asthénosphère** ?",
      "reponse": "Lithosphère = couche externe **rigide** (~100 km). Asthénosphère = couche sous-jacente **ductile** (solide déformable)."
    },
    {
      "id": "fc_svt19",
      "matiere": "svt",
      "theme": "Nutrition",
      "question": "Quel est le rôle des **enzymes digestives** ?",
      "reponse": "Transformer chimiquement les grosses molécules des aliments en petits **nutriments** solubles."
    },
    {
      "id": "fc_svt20",
      "matiere": "svt",
      "theme": "Système nerveux",
      "question": "Sous quelle forme circule le message le long d'un neurone vs dans une synapse ?",
      "reponse": "**Électrique** le long du neurone ; **chimique** (neurotransmetteurs) au niveau de la synapse."
    }
  ],
  "quiz": [
    {
      "id": "q_m1",
      "matiere": "maths",
      "theme": "Relatifs",
      "q": "Combien vaut $(-3) \\times (-4) \\times (-2)$ ?",
      "choix": [
        "-24",
        "24",
        "-9",
        "14"
      ],
      "rep": 0,
      "exp": "Il y a 3 facteurs négatifs (impair) → résultat négatif : $3 \\times 4 \\times 2 = 24$, donc **-24**."
    },
    {
      "id": "q_m2",
      "matiere": "maths",
      "theme": "Puissances",
      "q": "Combien vaut $-5^2$ ?",
      "choix": [
        "25",
        "-25",
        "-10",
        "10"
      ],
      "rep": 1,
      "exp": "Sans parenthèses, le carré ne s'applique qu'à 5 : $-5^2 = -(5\\times 5) = -25$."
    },
    {
      "id": "q_m3",
      "matiere": "maths",
      "theme": "Fractions",
      "q": "Combien vaut $\\frac{2}{3} + \\frac{1}{6}$ ?",
      "choix": [
        "$\\frac{3}{9}$",
        "$\\frac{5}{6}$",
        "$\\frac{3}{6}$",
        "$\\frac{2}{9}$"
      ],
      "rep": 1,
      "exp": "On met sur 6 : $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$."
    },
    {
      "id": "q_m4",
      "matiere": "maths",
      "theme": "Fractions",
      "q": "Combien vaut $\\frac{3}{5} \\div \\frac{6}{10}$ ?",
      "choix": [
        "1",
        "$\\frac{18}{50}$",
        "$\\frac{1}{2}$",
        "2"
      ],
      "rep": 0,
      "exp": "$\\frac{6}{10} = \\frac{3}{5}$, donc diviser un nombre par lui-même donne **1**."
    },
    {
      "id": "q_m5",
      "matiere": "maths",
      "theme": "Écriture scientifique",
      "q": "Quelle est l'écriture scientifique de $0{,}000\\,83$ ?",
      "choix": [
        "$83 \\times 10^{-5}$",
        "$8{,}3 \\times 10^{-4}$",
        "$0{,}83 \\times 10^{-3}$",
        "$8{,}3 \\times 10^{4}$"
      ],
      "rep": 1,
      "exp": "Il faut $1 \\le a < 10$ donc $a = 8{,}3$, et on décale la virgule de 4 rangs vers la droite : $10^{-4}$."
    },
    {
      "id": "q_m6",
      "matiere": "maths",
      "theme": "Calcul littéral",
      "q": "Développe et réduis $3x - (2x - 5)$.",
      "choix": [
        "$x - 5$",
        "$5x - 5$",
        "$x + 5$",
        "$5x + 5$"
      ],
      "rep": 2,
      "exp": "Le signe « $-$ » devant la parenthèse inverse tous les signes : $3x - 2x + 5 = x + 5$."
    },
    {
      "id": "q_m7",
      "matiere": "maths",
      "theme": "Équations",
      "q": "Quelle est la solution de $7x - 4 = 3x + 12$ ?",
      "choix": [
        "$x = 2$",
        "$x = 4$",
        "$x = 8$",
        "$x = 1{,}6$"
      ],
      "rep": 1,
      "exp": "$7x - 3x = 12 + 4 \\Rightarrow 4x = 16 \\Rightarrow x = 4$."
    },
    {
      "id": "q_m8",
      "matiere": "maths",
      "theme": "Pythagore",
      "q": "Dans $ABC$ rectangle en $A$, $AB = 9$ cm et $AC = 12$ cm. Quelle est la longueur $BC$ ?",
      "choix": [
        "15 cm",
        "21 cm",
        "14 cm",
        "13 cm"
      ],
      "rep": 0,
      "exp": "$BC^2 = 9^2 + 12^2 = 81 + 144 = 225$, donc $BC = \\sqrt{225} = 15$ cm."
    },
    {
      "id": "q_m9",
      "matiere": "maths",
      "theme": "Vitesses",
      "q": "Une voiture roule à $90\\text{ km/h}$. Quelle est sa vitesse en m/s ?",
      "choix": [
        "20 m/s",
        "25 m/s",
        "30 m/s",
        "32,4 m/s"
      ],
      "rep": 1,
      "exp": "$90 \\div 3{,}6 = 25$ m/s."
    },
    {
      "id": "q_m10",
      "matiere": "maths",
      "theme": "Probabilités",
      "q": "Un sac contient 3 boules rouges, 2 bleues et 5 vertes. Quelle est $P(\\text{bleue})$ ?",
      "choix": [
        "0,2",
        "0,3",
        "0,5",
        "0,25"
      ],
      "rep": 0,
      "exp": "Total = $3+2+5 = 10$ boules. $P(\\text{bleue}) = \\frac{2}{10} = 0{,}2$."
    },
    {
      "id": "q_f1",
      "matiere": "francais",
      "theme": "Versification",
      "q": "Un sonnet est composé de :",
      "choix": [
        "2 quatrains et 2 tercets (14 vers)",
        "3 quatrains (12 vers)",
        "4 tercets (12 vers)",
        "14 vers libres"
      ],
      "rep": 0,
      "exp": "Le sonnet est une forme fixe de 14 vers : deux quatrains (4+4) suivis de deux tercets (3+3)."
    },
    {
      "id": "q_f2",
      "matiere": "francais",
      "theme": "Figures de style",
      "q": "« Cette ville est un monstre dévorant. » Quelle est cette figure de style ?",
      "choix": [
        "Une comparaison",
        "Une métaphore",
        "Une anaphore",
        "Un oxymore"
      ],
      "rep": 1,
      "exp": "C'est une **métaphore** : rapprochement sans outil de comparaison."
    },
    {
      "id": "q_f3",
      "matiere": "francais",
      "theme": "Rimes",
      "q": "Dans un quatrain de schéma ABBA, les rimes sont :",
      "choix": [
        "Plates",
        "Croisées",
        "Embrassées",
        "Suivies"
      ],
      "rep": 2,
      "exp": "Les rimes A entourent (« embrassent ») les rimes B."
    },
    {
      "id": "q_f4",
      "matiere": "francais",
      "theme": "Réalisme",
      "q": "Qui a écrit la nouvelle réaliste *La Parure* ?",
      "choix": [
        "Victor Hugo",
        "Guy de Maupassant",
        "Molière",
        "Jules Verne"
      ],
      "rep": 1,
      "exp": "*La Parure* (1884) est une célèbre nouvelle réaliste à chute de Guy de Maupassant."
    },
    {
      "id": "q_f5",
      "matiere": "francais",
      "theme": "Fantastique",
      "q": "Quel est l'élément clé qui caractérise un récit fantastique ?",
      "choix": [
        "La présence de fées acceptées par tous",
        "Le doute entre explication réelle et surnaturelle",
        "Un voyage sur Mars en 2500",
        "Une morale animalière"
      ],
      "rep": 1,
      "exp": "Le fantastique naît de l'hésitation entre une cause rationnelle et une irruption surnaturelle dans le réel."
    },
    {
      "id": "q_f6",
      "matiere": "francais",
      "theme": "Voix passive",
      "q": "À quel temps est conjugué le verbe : « La porte était fermée par le gardien » ?",
      "choix": [
        "Passé composé passif",
        "Présent passif",
        "Imparfait passif",
        "Passé simple passif"
      ],
      "rep": 2,
      "exp": "L'auxiliaire « était » est à l'**imparfait** → imparfait à la voix passive."
    },
    {
      "id": "q_f7",
      "matiere": "francais",
      "theme": "Discours indirect",
      "q": "Transpose au discours indirect : Il avoua : « J'ai oublié mes clés. »",
      "choix": [
        "Il avoua qu'il a oublié ses clés.",
        "Il avoua qu'il avait oublié ses clés.",
        "Il avoua qu'il oubliait ses clés.",
        "Il avoua qu'il oublierait ses clés."
      ],
      "rep": 1,
      "exp": "Au passé, le passé composé devient **plus-que-parfait** (« avait oublié »)."
    },
    {
      "id": "q_f8",
      "matiere": "francais",
      "theme": "Modes verbaux",
      "q": "Quelle phrase est grammaticalement correcte ?",
      "choix": [
        "Après qu'il soit parti, bien qu'il est tard.",
        "Après qu'il est parti, bien qu'il soit tard.",
        "Après qu'il soit parti, bien qu'il soit tard.",
        "Après qu'il était parti, bien qu'il sera tard."
      ],
      "rep": 1,
      "exp": "« Après que » + **indicatif** (« est ») ; « bien que » + **subjonctif** (« soit »)."
    },
    {
      "id": "q_f9",
      "matiere": "francais",
      "theme": "Accords",
      "q": "Choisis l'accord correct : « Les chansons que j'ai ___ sont superbes. »",
      "choix": [
        "écouté",
        "écoutés",
        "écoutées",
        "écoutée"
      ],
      "rep": 2,
      "exp": "COD = « que » (= « les chansons », féminin pluriel) placé avant *avoir* → **écoutées**."
    },
    {
      "id": "q_f10",
      "matiere": "francais",
      "theme": "Points de vue",
      "q": "Le narrateur décrit uniquement ce qu'une caméra pourrait filmer. C'est le point de vue :",
      "choix": [
        "Omniscient",
        "Interne",
        "Externe",
        "Lyrique"
      ],
      "rep": 2,
      "exp": "Le point de vue **externe** n'a accès ni aux pensées ni au passé caché des personnages."
    },
    {
      "id": "q_hg1",
      "matiere": "histoire_geo",
      "theme": "Lumières",
      "q": "Qui a dirigé l'Encyclopédie avec d'Alembert ?",
      "choix": [
        "Voltaire",
        "Rousseau",
        "Diderot",
        "Montesquieu"
      ],
      "rep": 2,
      "exp": "Denis Diderot et Jean Le Rond d'Alembert dirigent la publication de l'*Encyclopédie* (1751–1772)."
    },
    {
      "id": "q_hg2",
      "matiere": "histoire_geo",
      "theme": "Révolution",
      "q": "Quand la Déclaration des Droits de l'Homme et du Citoyen (DDHC) a-t-elle été adoptée ?",
      "choix": [
        "14 juillet 1789",
        "4 août 1789",
        "26 août 1789",
        "21 septembre 1792"
      ],
      "rep": 2,
      "exp": "La DDHC est adoptée le **26 août 1789** par l'Assemblée constituante."
    },
    {
      "id": "q_hg3",
      "matiere": "histoire_geo",
      "theme": "Révolution",
      "q": "Quel événement met fin à la monarchie et ouvre la Ire République ?",
      "choix": [
        "1789",
        "1792",
        "1799",
        "1848"
      ],
      "rep": 1,
      "exp": "La Ire République est proclamée en **septembre 1792**."
    },
    {
      "id": "q_hg4",
      "matiere": "histoire_geo",
      "theme": "Esclavage",
      "q": "Sous quel texte juridique du XVIIe siècle l'esclavage dans les colonies françaises était-il réglementé ?",
      "choix": [
        "Le Code civil",
        "Le Code noir (1685)",
        "L'Édit de Nantes",
        "La DDHC"
      ],
      "rep": 1,
      "exp": "Promulgué sous Louis XIV en **1685**, le Code noir réglemente l'esclavage dans les colonies."
    },
    {
      "id": "q_hg5",
      "matiere": "histoire_geo",
      "theme": "IIIe République",
      "q": "Les lois Jules Ferry (1881–1882) rendent l'école primaire :",
      "choix": [
        "Payante et facultative",
        "Gratuite, laïque et obligatoire",
        "Réservée aux garçons",
        "Privée et religieuse"
      ],
      "rep": 1,
      "exp": "Elles posent les 3 piliers de l'école républicaine : **gratuite, laïque et obligatoire**."
    },
    {
      "id": "q_hg6",
      "matiere": "histoire_geo",
      "theme": "Laïcité",
      "q": "La loi de séparation des Églises et de l'État date de :",
      "choix": [
        "1789",
        "1848",
        "1881",
        "1905"
      ],
      "rep": 3,
      "exp": "Adoptée le **9 décembre 1905**, elle garantit la liberté de conscience et la neutralité de l'État."
    },
    {
      "id": "q_hg7",
      "matiere": "histoire_geo",
      "theme": "Géo — Urbanisation",
      "q": "Quelle part approximative de la population mondiale vit aujourd'hui en ville ?",
      "choix": [
        "25 %",
        "40 %",
        "Plus de 56 %",
        "90 %"
      ],
      "rep": 2,
      "exp": "Depuis 2007, plus d'un humain sur deux vit en ville (plus de **56 %** aujourd'hui)."
    },
    {
      "id": "q_hg8",
      "matiere": "histoire_geo",
      "theme": "Géo — Mers",
      "q": "Quel canal relie la mer Méditerranée à la mer Rouge ?",
      "choix": [
        "Canal de Panama",
        "Canal de Suez",
        "Détroit de Malacca",
        "Canal de Kiel"
      ],
      "rep": 1,
      "exp": "Le **canal de Suez** (Égypte) évite de contourner toute l'Afrique."
    },
    {
      "id": "q_hg9",
      "matiere": "histoire_geo",
      "theme": "EMC — Justice",
      "q": "Un vol avec violence est un délit jugé devant :",
      "choix": [
        "Le tribunal de police",
        "Le tribunal correctionnel",
        "La cour d'assises",
        "Le conseil de prud'hommes"
      ],
      "rep": 1,
      "exp": "Les **délits** sont jugés par le **tribunal correctionnel**."
    },
    {
      "id": "q_hg10",
      "matiere": "histoire_geo",
      "theme": "EMC — Information",
      "q": "Quel réflexe est le plus fiable pour repérer une infox (fake news) ?",
      "choix": [
        "Se fier au nombre de likes",
        "Croiser plusieurs sources reconnues et vérifier la date",
        "Partager vite pour demander l'avis",
        "Croire tout ce qui a une belle photo"
      ],
      "rep": 1,
      "exp": "Vérifier l'auteur, la date et **croiser les sources** indépendantes est la base de l'esprit critique."
    },
    {
      "id": "q_pc1",
      "matiere": "physique",
      "theme": "Air",
      "q": "Quel gaz représente environ 78 % de l'air ?",
      "choix": [
        "Le dioxygène",
        "Le diazote",
        "Le dioxyde de carbone",
        "L'hélium"
      ],
      "rep": 1,
      "exp": "L'air est composé à ~78 % de diazote ($N_2$) et ~21 % de dioxygène ($O_2$)."
    },
    {
      "id": "q_pc2",
      "matiere": "physique",
      "theme": "Tests chimiques",
      "q": "Un gaz trouble l'eau de chaux. C'est du :",
      "choix": [
        "Dioxygène ($O_2$)",
        "Diazote ($N_2$)",
        "Dioxyde de carbone ($CO_2$)",
        "Dihydrogène ($H_2$)"
      ],
      "rep": 2,
      "exp": "L'eau de chaux est le test caractéristique du **$CO_2$**."
    },
    {
      "id": "q_pc3",
      "matiere": "physique",
      "theme": "Combustions",
      "q": "Lors de la combustion du carbone dans l'air, la masse totale des réactifs et des produits :",
      "choix": [
        "Augmente",
        "Diminue",
        "Reste constante",
        "Devient nulle"
      ],
      "rep": 2,
      "exp": "D'après Lavoisier, les atomes se conservent → la **masse reste constante**."
    },
    {
      "id": "q_pc4",
      "matiere": "physique",
      "theme": "Masse volumique",
      "q": "Un cube de 2 cm de côté ($V = 8\\text{ cm}^3$) a une masse de 24 g. Quelle est sa masse volumique ?",
      "choix": [
        "$3\\text{ g/cm}^3$",
        "$192\\text{ g/cm}^3$",
        "$0{,}33\\text{ g/cm}^3$",
        "$16\\text{ g/cm}^3$"
      ],
      "rep": 0,
      "exp": "$\\rho = \\frac{m}{V} = \\frac{24}{8} = 3\\text{ g/cm}^3$. Il coule dans l'eau."
    },
    {
      "id": "q_pc5",
      "matiere": "physique",
      "theme": "États",
      "q": "Dans quel état les molécules sont-elles très espacées et en mouvement désordonné ?",
      "choix": [
        "Solide",
        "Liquide",
        "Gazeux",
        "Cristallin"
      ],
      "rep": 2,
      "exp": "À l'état **gazeux**, les molécules occupent tout l'espace disponible."
    },
    {
      "id": "q_pc6",
      "matiere": "physique",
      "theme": "Mesures",
      "q": "Quel appareil mesure la tension électrique et comment est-il branché ?",
      "choix": [
        "Ampèremètre en série",
        "Voltmètre en dérivation",
        "Voltmètre en série",
        "Ohmmètre en dérivation"
      ],
      "rep": 1,
      "exp": "La tension $U$ (en volts) se mesure avec un **voltmètre branché en dérivation**."
    },
    {
      "id": "q_pc7",
      "matiere": "physique",
      "theme": "Circuits",
      "q": "Dans un circuit en série, si le générateur délivre 12 V et la lampe 1 reçoit 5 V, la lampe 2 reçoit :",
      "choix": [
        "12 V",
        "7 V",
        "17 V",
        "2,4 V"
      ],
      "rep": 1,
      "exp": "Loi d'additivité des tensions : $U_2 = 12 - 5 = 7\\text{ V}$."
    },
    {
      "id": "q_pc8",
      "matiere": "physique",
      "theme": "Loi d'Ohm",
      "q": "Un résistor de $100\\,\\Omega$ est soumis à une tension de 10 V. Quelle est l'intensité $I$ ?",
      "choix": [
        "1000 A",
        "10 A",
        "0,1 A",
        "0,01 A"
      ],
      "rep": 2,
      "exp": "$I = \\frac{U}{R} = \\frac{10}{100} = 0{,}1\\text{ A}$ (soit 100 mA)."
    },
    {
      "id": "q_pc9",
      "matiere": "physique",
      "theme": "Son",
      "q": "On entend le tonnerre 3 secondes après avoir vu l'éclair. À quelle distance environ est l'orage ?",
      "choix": [
        "100 m",
        "1 km",
        "3 km",
        "10 km"
      ],
      "rep": 1,
      "exp": "$d = v_{\\text{son}} \\times t = 340 \\times 3 = 1020\\text{ m} \\approx 1\\text{ km}$."
    },
    {
      "id": "q_pc10",
      "matiere": "physique",
      "theme": "Lumière",
      "q": "Qu'est-ce qu'une année-lumière ?",
      "choix": [
        "Une durée de 365 jours",
        "La distance parcourue par la lumière en un an",
        "Une unité de vitesse",
        "L'âge d'une étoile"
      ],
      "rep": 1,
      "exp": "L'année-lumière est une unité de **distance** ($approx 9{,}46 \\times 10^{12}$ km)."
    },
    {
      "id": "q_svt1",
      "matiere": "svt",
      "theme": "Séismes",
      "q": "Comment appelle-t-on le point en surface où un séisme est le plus violemment ressenti ?",
      "choix": [
        "Le foyer",
        "L'épicentre",
        "La dorsale",
        "La faille"
      ],
      "rep": 1,
      "exp": "L'**épicentre** est situé à la verticale du foyer, à la surface."
    },
    {
      "id": "q_svt2",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Une lave très fluide qui coule rapidement caractérise un volcanisme :",
      "choix": [
        "Explosif",
        "Effusif",
        "Sismique",
        "Sédimentaire"
      ],
      "rep": 1,
      "exp": "Le volcanisme **effusif** (lave fluide) produit des coulées sans grandes explosions."
    },
    {
      "id": "q_svt3",
      "matiere": "svt",
      "theme": "Tectonique",
      "q": "La rencontre de deux plaques continentales forme :",
      "choix": [
        "Une dorsale océanique",
        "Une fosse marine",
        "Une chaîne de montagnes",
        "Un volcan effusif"
      ],
      "rep": 2,
      "exp": "La collision continentale crée des chaînes de montagnes comme l'Himalaya ou les Alpes."
    },
    {
      "id": "q_svt4",
      "matiere": "svt",
      "theme": "Climat",
      "q": "Quel gaz émis en excès par la combustion des énergies fossiles amplifie l'effet de serre ?",
      "choix": [
        "Diazote ($N_2$)",
        "Dioxygène ($O_2$)",
        "Dioxyde de carbone ($CO_2$)",
        "Argon ($Ar$)"
      ],
      "rep": 2,
      "exp": "Le **$CO_2$** (et le méthane $CH_4$) est un gaz à effet de serre majeur."
    },
    {
      "id": "q_svt5",
      "matiere": "svt",
      "theme": "Respiration",
      "q": "À quel endroit précis le dioxygène passe-t-il de l'air dans le sang ?",
      "choix": [
        "La trachée",
        "Les bronches",
        "Les alvéoles pulmonaires",
        "L'estomac"
      ],
      "rep": 2,
      "exp": "Les échanges gazeux s'effectuent au niveau des **alvéoles pulmonaires**, très vascularisées."
    },
    {
      "id": "q_svt6",
      "matiere": "svt",
      "theme": "Système nerveux",
      "q": "Quel organe transmet un message nerveux moteur jusqu'au muscle ?",
      "choix": [
        "Un os",
        "Un nerf moteur",
        "Une alvéole",
        "Une artère"
      ],
      "rep": 1,
      "exp": "Le message moteur part du centre nerveux et suit un **nerf moteur** vers le muscle effecteur."
    },
    {
      "id": "q_svt7",
      "matiere": "svt",
      "theme": "Génétique",
      "q": "Combien de chromosomes possède un spermatozoïde ou un ovule humain ?",
      "choix": [
        "46",
        "23",
        "92",
        "12"
      ],
      "rep": 1,
      "exp": "Chaque gamète contient **23 chromosomes** ; leur fusion rétablit 46 chromosomes (23 paires)."
    },
    {
      "id": "q_svt8",
      "matiere": "svt",
      "theme": "Contraception",
      "q": "Quel moyen de contraception protège AUSSI contre les IST ?",
      "choix": [
        "La pilule",
        "Le stérilet (DIU)",
        "Le préservatif",
        "L'implant"
      ],
      "rep": 2,
      "exp": "Seul le **préservatif** (masculin ou féminin) protège à la fois des grossesses et des IST."
    },
    {
      "id": "q_svt9",
      "matiere": "svt",
      "theme": "Immunité",
      "q": "Les anticorps sont fabriqués par :",
      "choix": [
        "Les globules rouges",
        "Les lymphocytes B",
        "Les neurones",
        "Les plaquettes"
      ],
      "rep": 1,
      "exp": "Les **lymphocytes B** sécrètent des anticorps spécifiques à chaque antigène."
    },
    {
      "id": "q_svt10",
      "matiere": "svt",
      "theme": "Médicaments",
      "q": "Pour soigner une grippe (maladie virale), un antibiotique est :",
      "choix": [
        "Très efficace",
        "Inefficace",
        "Obligatoire",
        "Préventif"
      ],
      "rep": 1,
      "exp": "Les antibiotiques ne détruisent **que les bactéries**, pas les virus."
    },
    {
      "id": "q_en1",
      "matiere": "anglais",
      "theme": "Prétérit",
      "q": "Complete: « Last night, she ___ to the cinema with her friends. »",
      "choix": [
        "go",
        "goes",
        "went",
        "gone"
      ],
      "rep": 2,
      "exp": "Date passée (*last night*) → prétérit irrégulier de *go* = **went**."
    },
    {
      "id": "q_en2",
      "matiere": "anglais",
      "theme": "Prétérit",
      "q": "Choose the correct question:",
      "choix": [
        "Did you saw the film?",
        "Did you see the film?",
        "Saw you the film?",
        "Do you saw the film?"
      ],
      "rep": 1,
      "exp": "Après *Did*, on utilise toujours la base verbale : **Did you see**."
    },
    {
      "id": "q_en3",
      "matiere": "anglais",
      "theme": "Past continuous",
      "q": "Complete: « While they ___ football, it started to rain. »",
      "choix": [
        "played",
        "were playing",
        "was playing",
        "are playing"
      ],
      "rep": 1,
      "exp": "Action longue interrompue au passé avec *they* → **were playing**."
    },
    {
      "id": "q_en4",
      "matiere": "anglais",
      "theme": "Present Perfect",
      "q": "Complete: « I have lived in France ___ 2018. »",
      "choix": [
        "for",
        "since",
        "ago",
        "during"
      ],
      "rep": 1,
      "exp": "*2018* est un point de départ précis → **since**."
    },
    {
      "id": "q_en5",
      "matiere": "anglais",
      "theme": "Present Perfect",
      "q": "Complete: « Have you ___ tried sushi? »",
      "choix": [
        "never",
        "ever",
        "since",
        "yesterday"
      ],
      "rep": 1,
      "exp": "Dans une question sur une expérience de vie, on utilise **ever**."
    },
    {
      "id": "q_en6",
      "matiere": "anglais",
      "theme": "Comparatif",
      "q": "Complete: « My sister is ___ than me. »",
      "choix": [
        "more tall",
        "taller",
        "tallest",
        "the tallest"
      ],
      "rep": 1,
      "exp": "*tall* est un adjectif court → **taller than**."
    },
    {
      "id": "q_en7",
      "matiere": "anglais",
      "theme": "Superlatif",
      "q": "Complete: « This is ___ movie I have ever seen! »",
      "choix": [
        "the baddest",
        "worse",
        "the worst",
        "more bad"
      ],
      "rep": 2,
      "exp": "*bad* est irrégulier → superlatif = **the worst**."
    },
    {
      "id": "q_en8",
      "matiere": "anglais",
      "theme": "Futur",
      "q": "Complete: « Look at those black clouds! It ___ rain! »",
      "choix": [
        "is going to",
        "will be",
        "did",
        "was"
      ],
      "rep": 0,
      "exp": "Preuve visible dans le présent (nuages noirs) → **be going to**."
    },
    {
      "id": "q_en9",
      "matiere": "anglais",
      "theme": "Modaux",
      "q": "Choose the sentence meaning « Il n'est pas obligé de venir »:",
      "choix": [
        "He mustn't come.",
        "He doesn't have to come.",
        "He can't come.",
        "He shouldn't come."
      ],
      "rep": 1,
      "exp": "*doesn't have to* = absence d'obligation ; *mustn't* = interdiction !"
    },
    {
      "id": "q_en10",
      "matiere": "anglais",
      "theme": "Modaux",
      "q": "Which sentence is grammatically correct?",
      "choix": [
        "She can to speak English.",
        "She cans speak English.",
        "She can speak English.",
        "She can speaking English."
      ],
      "rep": 2,
      "exp": "Modal + base verbale, sans `-s` et sans `to` : **She can speak English.**"
    },
    {
      "id": "q_svt11",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Où se forme le magma qui alimente les volcans ?",
      "choix": [
        "Dans le cratère",
        "Par fusion partielle des roches en profondeur",
        "Dans l'atmosphère",
        "Au fond des rivières"
      ],
      "rep": 1,
      "exp": "Le magma se forme par **fusion partielle** de roches entre 50 et 150 km de profondeur."
    },
    {
      "id": "q_svt12",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Un magma **pauvre en silice** est généralement :",
      "choix": [
        "Très visqueux et explosif",
        "Très fluide et effusif",
        "Solide et glacé",
        "Rempli de cendres grises"
      ],
      "rep": 1,
      "exp": "Pauvre en silice → **fluide** : les gaz s'échappent facilement → volcanisme **effusif**."
    },
    {
      "id": "q_svt13",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Quelle est la forme typique d'un volcan effusif comme à Hawaï ou La Réunion ?",
      "choix": [
        "Cône très raide avec dôme de lave",
        "Volcan bouclier large à pentes douces",
        "Cratère profond sans pente",
        "Chaîne de montagnes sans lave"
      ],
      "rep": 1,
      "exp": "La lave fluide s'étale loin et construit un **volcan bouclier** large."
    },
    {
      "id": "q_svt14",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Qu'est-ce qu'une nuée ardente ?",
      "choix": [
        "Une pluie d'eau tiède",
        "Une coulée de lave très lente",
        "Un nuage brûlant de gaz et cendres ultra-rapide",
        "Un nuage d'orage"
      ],
      "rep": 2,
      "exp": "Typique des volcans **explosifs**, elle dépasse 400 °C et 100–300 km/h."
    },
    {
      "id": "q_svt15",
      "matiere": "svt",
      "theme": "Volcans",
      "q": "Dans quel contexte trouve-t-on la « Ceinture de feu du Pacifique » ?",
      "choix": [
        "Des dorsales océaniques",
        "Des zones de subduction (volcanisme explosif)",
        "Des collisions sans volcan",
        "Des déserts froids"
      ],
      "rep": 1,
      "exp": "La Ceinture de feu correspond aux **zones de subduction** (volcans explosifs)."
    },
    {
      "id": "q_svt16",
      "matiere": "svt",
      "theme": "Volcans — Risques",
      "q": "Un volcan explosif très actif situé sur une île totalement déserte présente :",
      "choix": [
        "Un risque maximal",
        "Un aléa fort mais un risque faible",
        "Un enjeu énorme",
        "Un aléa nul"
      ],
      "rep": 1,
      "exp": "$\\text{Risque} = \\text{Aléa} \\times \\text{Enjeu}$. Sans population ni bien (enjeu ≈ 0), le risque est faible."
    },
    {
      "id": "q_svt17",
      "matiere": "svt",
      "theme": "Volcans — Surveillance",
      "q": "Quel instrument détecte le **gonflement** d'un volcan avant une éruption ?",
      "choix": [
        "Un thermomètre médical",
        "Un inclinomètre ou GPS de précision",
        "Un voltmètre",
        "Un baromètre scolaire"
      ],
      "rep": 1,
      "exp": "Les **inclinomètres et GPS** mesurent la déformation millimétrique du cône volcanique."
    },
    {
      "id": "q_svt18",
      "matiere": "svt",
      "theme": "Séismes",
      "q": "L'échelle qui évalue les **dégâts observés en surface** lors d'un séisme est :",
      "choix": [
        "L'échelle de Richter",
        "L'échelle EMS 98 (intensité)",
        "L'échelle des décibels",
        "L'échelle de Celsius"
      ],
      "rep": 1,
      "exp": "L'**intensité EMS** mesure les effets et dégâts en surface."
    },
    {
      "id": "q_svt19",
      "matiere": "svt",
      "theme": "Plaques",
      "q": "Laquelle de ces affirmations sur les plaques lithosphériques est VRAIE ?",
      "choix": [
        "Elles flottent sur un océan de lave liquide",
        "Elles bougent de plusieurs kilomètres par an",
        "Elles reposent sur l'asthénosphère solide ductile",
        "Elles ne provoquent aucun séisme"
      ],
      "rep": 2,
      "exp": "La lithosphère rigide se déplace de quelques **cm/an** sur l'asthénosphère **solide ductile**."
    },
    {
      "id": "q_svt20",
      "matiere": "svt",
      "theme": "Système nerveux",
      "q": "Dans quel ordre l'information circule-t-elle lors d'un mouvement ?",
      "choix": [
        "Muscle → cerveau → œil",
        "Œil → nerf sensitif → cerveau → nerf moteur → muscle",
        "Cerveau → œil → nerf moteur",
        "Nerf moteur → moelle → œil"
      ],
      "rep": 1,
      "exp": "Sensitif (entrée) → centre nerveux → moteur (sortie) → muscle."
    }
  ],
  "examens": [
    {
      "id": "ex_maths",
      "matiere": "maths",
      "titre": "DS Complet 4ème — Mathématiques",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Calculatrice autorisée. Toute réponse doit être soigneusement justifiée. Rédiger les étapes de calcul et conclure par une phrase.",
      "exercices": [
        {
          "titre": "Exercice 1 — Nombres relatifs, fractions et puissances",
          "points": 5,
          "enonce": "Calculer les expressions suivantes en détaillant toutes les étapes et en donnant les résultats sous forme irréductible (ou écriture scientifique pour C).",
          "questions": [
            "a) $A = (-3) \\times 4 - (-2) \\times (-5)$ (1,5 pt)",
            "b) $B = \\frac{5}{6} - \\frac{2}{3} \\div \\frac{4}{9}$ (2 pts)",
            "c) Donner l'écriture scientifique de $C = 450\\,000 \\times 0{,}0002$ (1,5 pt)"
          ],
          "corrige": "• a) $A = -12 - (+10) = -12 - 10 = \\mathbf{-22}$.\n• b) Priorité à la division : $\\frac{2}{3} \\div \\frac{4}{9} = \\frac{2}{3} \\times \\frac{9}{4} = \\frac{18}{12} = \\frac{3}{2}$.\n  Puis $B = \\frac{5}{6} - \\frac{3}{2} = \\frac{5}{6} - \\frac{9}{6} = -\\frac{4}{6} = \\mathbf{-\\frac{2}{3}}$.\n• c) $C = 4{,}5 \\times 10^5 \\times 2 \\times 10^{-4} = 9 \\times 10^{5-4} = \\mathbf{9 \\times 10^1}$ ($= 90$)."
        },
        {
          "titre": "Exercice 2 — Calcul littéral et équation",
          "points": 5,
          "enonce": "On considère l'expression $E = (2x - 3)(x + 4) - (x - 5)$.",
          "questions": [
            "a) Développer et réduire $E$. (2 pts)",
            "b) Factoriser $F = 12x^2 - 18x$. (1 pt)",
            "c) Résoudre l'équation $6x - 7 = 2x + 13$ et vérifier le résultat. (2 pts)"
          ],
          "corrige": "• a) $(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$.\n  Donc $E = 2x^2 + 5x - 12 - x + 5 = \\mathbf{2x^2 + 4x - 7}$.\n• b) Facteur commun $6x$ : $F = \\mathbf{6x(2x - 3)}$.\n• c) $6x - 2x = 13 + 7 \\Rightarrow 4x = 20 \\Rightarrow \\mathbf{x = 5}$.\n  Vérification : $6(5)-7 = 23$ et $2(5)+13 = 23$."
        },
        {
          "titre": "Exercice 3 — Pythagore et cosinus",
          "points": 6,
          "enonce": "Une échelle de longueur $BC = 5\\text{ m}$ est appuyée contre un mur vertical $[AB]$ supposé perpendiculaire au sol horizontal $[AC]$. Le pied de l'échelle est placé à $AC = 3\\text{ m}$ du mur.",
          "questions": [
            "a) Calculer la hauteur $AB$ atteinte par l'échelle sur le mur. (2,5 pts)",
            "b) Calculer la mesure de l'angle $\\widehat{ACB}$ formé avec le sol (arrondie au degré). (2 pts)",
            "c) Un second triangle a pour côtés $7\\text{ cm}$, $8\\text{ cm}$ et $11\\text{ cm}$. Est-il rectangle ? Justifier. (1,5 pt)"
          ],
          "corrige": "• a) Le triangle $ABC$ est rectangle en $A$. D'après le théorème de Pythagore :\n  $BC^2 = AB^2 + AC^2 \\Rightarrow 5^2 = AB^2 + 3^2 \\Rightarrow AB^2 = 25 - 9 = 16 \\Rightarrow \\mathbf{AB = 4\\text{ m}}$.\n• b) $\\cos(\\widehat{ACB}) = \\frac{AC}{BC} = \\frac{3}{5} = 0{,}6$. Avec $\\arccos(0{,}6)$ : $\\mathbf{\\widehat{ACB} \\approx 53^\\circ}$.\n• c) Plus grand côté : $11^2 = 121$. Autres côtés : $7^2 + 8^2 = 49 + 64 = 113$.\n  Comme $121 \\neq 113$, d'après la contraposée du théorème de Pythagore, **ce triangle n'est pas rectangle**."
        },
        {
          "titre": "Exercice 4 — Vitesse et statistiques",
          "points": 4,
          "enonce": "Léa parcourt 9 km à vélo en 30 minutes. Voici ses temps (en min) sur ses 6 derniers trajets : 28 ; 32 ; 30 ; 35 ; 29 ; 32.",
          "questions": [
            "a) Quelle est sa vitesse moyenne en km/h sur 9 km en 30 min ? (1,5 pt)",
            "b) Calculer la moyenne, la médiane et l'étendue de la série des 6 trajets. (2,5 pts)"
          ],
          "corrige": "• a) $30\\text{ min} = 0{,}5\\text{ h}$. Donc $v = \\frac{9}{0{,}5} = \\mathbf{18\\text{ km/h}}$.\n• b) Série ordonnée : 28 ; 29 ; **30 ; 32** ; 32 ; 35.\n  - Moyenne : $(28+29+30+32+32+35) / 6 = 186 / 6 = \\mathbf{31\\text{ min}}$.\n  - Médiane (effectif pair = 6) : moyenne des 3e et 4e valeurs = $(30 + 32)/2 = \\mathbf{31\\text{ min}}$.\n  - Étendue : $35 - 28 = \\mathbf{7\\text{ min}}$."
        }
      ]
    },
    {
      "id": "ex_francais",
      "matiere": "francais",
      "titre": "DS Complet 4ème — Français",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Extrait inspiré du récit fantastique : « Il était minuit lorsque j'entendis le parquet grincer derrière moi. La pièce était vide ; pourtant, le miroir reflétait une silhouette immobile qui semblait me fixer. Mon cœur battait comme un tambour. Étais-je en train de devenir fou ? »",
      "exercices": [
        {
          "titre": "Exercice 1 — Compréhension et analyse littéraire",
          "points": 7,
          "enonce": "Appuyez-vous sur le court extrait ci-dessus en citant le texte entre guillemets.",
          "questions": [
            "a) Relevez deux éléments qui montrent que le texte appartient au registre fantastique. (2 pts)",
            "b) Quelle est la figure de style dans « Mon cœur battait comme un tambour » ? Quel effet produit-elle ? (2 pts)",
            "c) Identifiez le point de vue narratif et justifiez votre réponse. (1,5 pt)",
            "d) Relevez un indice de doute (modalisateur) dans la phrase sur le miroir. (1,5 pt)"
          ],
          "corrige": "• a) Irruption d'un fait étrange dans un cadre quotidien (« une silhouette immobile » dans une pièce « vide ») + doute du narrateur (« Étais-je en train de devenir fou ? »).\n• b) **Comparaison** (outil : *comme*). Elle traduit la panique intense et les battements rapides du narrateur.\n• c) Point de vue **interne** : emploi de la 1re personne (« j'entendis », « mon cœur ») et accès aux sensations et questions intimes.\n• d) Verbe modalisateur **« semblait »** (incertitude entre réalité et illusion)."
        },
        {
          "titre": "Exercice 2 — Grammaire et langue",
          "points": 7,
          "enonce": "Manipulez les phrases suivantes avec précision.",
          "questions": [
            "a) Mettez à la voix passive : « L'ombre effrayait le narrateur. » Indiquez le temps. (2 pts)",
            "b) Passez au discours indirect : Il murmura : « J'ai vu quelqu'un hier soir. » (2 pts)",
            "c) Accordez correctement : « Les portes que j'ai (fermé) étaient (verrouillé). » (2 pts)",
            "d) Choisissez la bonne forme : « Bien qu'il (est / soit) tard, il lit après qu'il (a / ait) dîné. » (1 pt)"
          ],
          "corrige": "• a) « **Le narrateur était effrayé par l'ombre.** » → **Imparfait** à la voix passive.\n• b) « Il murmura **qu'il avait vu quelqu'un la veille au soir**. »\n• c) « **fermées** » (COD « que » = les portes, fém. plur. avant *avoir*) ; « **verrouillées** » (attribut du sujet avec *être*).\n• d) « Bien qu'il **soit** tard (subjonctif), il lit après qu'il **a** dîné (indicatif). »"
        },
        {
          "titre": "Exercice 3 — Écriture courte (10 à 12 lignes)",
          "points": 6,
          "enonce": "Imaginez la suite de l'extrait en maintenant le doute fantastique jusqu'au bout.",
          "questions": [
            "Consignes : utiliser « je », alterner imparfait et passé simple, insérer au moins un modalisateur (sembler, peut-être…) et une phrase interrogative traduisant la peur. (6 pts)"
          ],
          "corrige": "Critères d'auto-évaluation (/6) :\n• 2 pts : cohérence et respect du suspense fantastique (pas d'explication magique assumée).\n• 2 pts : alternance juste imparfait/passé simple + usage de la 1re personne.\n• 1 pt : présence d'un modalisateur et d'une question d'angoisse.\n• 1 pt : orthographe, accords et ponctuation soignés."
        }
      ]
    },
    {
      "id": "ex_hg",
      "matiere": "histoire_geo",
      "titre": "DS Complet 4ème — Histoire-Géo & EMC",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Rédigez des phrases complètes et appuyez vos réponses sur des dates, notions et exemples précis du cours.",
      "exercices": [
        {
          "titre": "Exercice 1 — Repères chronologiques (Histoire)",
          "points": 5,
          "enonce": "Associez chaque date à l'événement majeur correspondant et précisez le régime politique.",
          "questions": [
            "a) 14 juillet 1789 et 26 août 1789 (2 pts)",
            "b) Septembre 1792 (1 pt)",
            "c) 1848 (1 pt)",
            "d) 9 décembre 1905 (1 pt)"
          ],
          "corrige": "• a) 14 juillet 1789 : prise de la Bastille ; 26 août 1789 : adoption de la DDHC (fin de la monarchie absolue, vers la monarchie constitutionnelle).\n• b) Proclamation de la **Ire République**.\n• c) Abolition définitive de l'esclavage en France (IIe République).\n• d) Loi de séparation des Églises et de l'État (IIIe République — laïcité)."
        },
        {
          "titre": "Exercice 2 — Développement construit (Histoire)",
          "points": 6,
          "enonce": "En une dizaine de lignes, expliquez comment les philosophes des Lumières ont remis en cause la monarchie absolue et la société d'ordres au XVIIIe siècle.",
          "questions": [
            "Attendus : citer au moins 2 philosophes et leurs idées clés, ainsi qu'un exemple d'outil de diffusion des savoirs. (6 pts)"
          ],
          "corrige": "Points clés à inclure :\n• **Voltaire** : dénonce l'intolérance religieuse et défend la liberté de pensée et d'expression.\n• **Montesquieu** : prône la **séparation des pouvoirs** (exécutif, législatif, judiciaire) contre l'absolutisme.\n• **Rousseau** : défend l'égalité et la souveraineté populaire (*Le Contrat social*).\n• **Diffusion** : *L'Encyclopédie* de **Diderot et d'Alembert**, les salons et les cafés.\n• Ces idées préparent directement la Révolution française de 1789 et la DDHC."
        },
        {
          "titre": "Exercice 3 — Géographie (Mers, océans et urbanisation)",
          "points": 5,
          "enonce": "Répondez précisément sur les grands enjeux géographiques de la mondialisation.",
          "questions": [
            "a) Donnez deux raisons pour lesquelles les mers et océans sont essentiels à la mondialisation. Citez 2 canaux stratégiques. (3 pts)",
            "b) Définissez la « métropolisation » et donnez un exemple de ville mondiale. (2 pts)"
          ],
          "corrige": "• a) 80–90 % des échanges mondiaux en volume passent par voie maritime (conteneurisation) + richesse en ressources halieutiques, énergétiques et câbles sous-marins. Canaux : **Suez** et **Panama**.\n• b) Concentration des habitants, des activités économiques et des pouvoirs de décision dans les plus grandes villes. Ex. : **New York, Tokyo, Londres ou Paris**."
        },
        {
          "titre": "Exercice 4 — EMC (La justice)",
          "points": 4,
          "enonce": "Cas pratique : un automobiliste grille un feu rouge (contravention), puis un cambrioleur est arrêté (délit).",
          "questions": [
            "a) Devant quel tribunal chacun sera-t-il jugé ? (2 pts)",
            "b) Citez deux principes fondamentaux qui protègent tout accusé en France. (2 pts)"
          ],
          "corrige": "• a) Feu rouge (contravention) → **tribunal de police**. Cambriolage (délit) → **tribunal correctionnel**.\n• b) **Présomption d'innocence**, droit à être défendu par un avocat, droit de faire appel, indépendance de la justice (deux suffisent)."
        }
      ]
    },
    {
      "id": "ex_pc",
      "matiere": "physique",
      "titre": "DS Complet 4ème — Physique-Chimie",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Calculatrice autorisée. Pensez à écrire la formule littérale, vérifier les unités et souligner le résultat final avec son unité.",
      "exercices": [
        {
          "titre": "Exercice 1 — Transformations chimiques & combustions",
          "points": 6,
          "enonce": "On réalise la combustion complète de 16 g de méthane ($CH_4$) dans 64 g de dioxygène ($O_2$). Il se forme 44 g de dioxyde de carbone ($CO_2$) et de l'eau ($H_2O$).",
          "questions": [
            "a) Écrire l'équation ajustée de la combustion complète du méthane. (2 pts)",
            "b) Calculer la masse d'eau formée en justifiant. (2 pts)",
            "c) Quel danger apparaît si le dioxygène manque dans une chaudière ? Quel gaz se forme ? (2 pts)"
          ],
          "corrige": "• a) $\\mathbf{CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O}$.\n• b) Conservation de la masse (Lavoisier) : $m_{\\text{réactifs}} = 16 + 64 = 80\\text{ g}$.\n  Donc $m_{\\text{eau}} = 80 - 44 = \\mathbf{36\\text{ g}}$.\n• c) Combustion **incomplète** → formation de **monoxyde de carbone ($CO$)**, gaz inodore, incolore et mortel."
        },
        {
          "titre": "Exercice 2 — Masse volumique",
          "points": 4,
          "enonce": "Une bague prétendument en or a une masse de $m = 45\\text{ g}$ et un volume de $V = 5\\text{ cm}^3$. Donnée : $\\rho_{\\text{or}} = 19{,}3\\text{ g/cm}^3$ ; $\\rho_{\\text{cuivre}} = 9{,}0\\text{ g/cm}^3$.",
          "questions": [
            "a) Calculer la masse volumique $\\rho$ de la bague. (2 pts)",
            "b) Est-elle en or pur ? Justifier. Va-t-elle flotter dans l'eau ? (2 pts)"
          ],
          "corrige": "• a) $\\rho = \\frac{m}{V} = \\frac{45}{5} = \\mathbf{9{,}0\\text{ g/cm}^3}$.\n• b) Non, elle correspond à du **cuivre** ($9{,}0 \\neq 19{,}3$). Comme $9{,}0 > 1\\text{ g/cm}^3$ (eau), elle **coule** dans l'eau."
        },
        {
          "titre": "Exercice 3 — Électricité & loi d'Ohm",
          "points": 6,
          "enonce": "Un générateur de tension $U_G = 12\\text{ V}$ alimente en série une lampe $L$ et un conducteur ohmique de résistance $R = 40\\,\\Omega$. L'intensité mesurée dans le circuit vaut $I = 150\\text{ mA}$.",
          "questions": [
            "a) Convertir $I$ en ampères puis calculer la tension $U_R$ aux bornes du résistor. (2,5 pts)",
            "b) En déduire la tension $U_L$ aux bornes de la lampe (citer la loi). (2 pts)",
            "c) Comment brancher un voltmètre pour vérifier $U_L$ ? (1,5 pt)"
          ],
          "corrige": "• a) $I = 150\\text{ mA} = 0{,}15\\text{ A}$. Loi d'Ohm : $U_R = R \\times I = 40 \\times 0{,}15 = \\mathbf{6\\text{ V}}$.\n• b) Circuit en série → loi d'**additivité des tensions** : $U_G = U_L + U_R \\Rightarrow U_L = 12 - 6 = \\mathbf{6\\text{ V}}$.\n• c) Le voltmètre doit être branché en **dérivation** aux bornes de la lampe $L$."
        },
        {
          "titre": "Exercice 4 — Son et lumière",
          "points": 4,
          "enonce": "Pendant un orage, Léa voit un éclair puis entend le tonnerre 5 secondes plus tard. ($v_{\\text{son}} = 340\\text{ m/s}$).",
          "questions": [
            "a) Pourquoi voit-on l'éclair avant d'entendre le tonnerre ? (1,5 pt)",
            "b) À quelle distance se trouve l'orage ? (2,5 pts)"
          ],
          "corrige": "• a) La lumière se propage à environ $300\\,000\\text{ km/s}$, près d'un million de fois plus vite que le son ($340\\text{ m/s}$).\n• b) $d = v_{\\text{son}} \\times t = 340 \\times 5 = \\mathbf{1\\,700\\text{ m} = 1{,}7\\text{ km}}$."
        }
      ]
    },
    {
      "id": "ex_svt",
      "matiere": "svt",
      "titre": "DS Complet 4ème — SVT",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Répondez de manière claire et structurée en utilisant le vocabulaire scientifique exact.",
      "exercices": [
        {
          "titre": "Exercice 1 — Tectonique des plaques",
          "points": 6,
          "enonce": "Au large de l'Amérique du Sud, la plaque océanique de Nazca plonge sous la plaque continentale sud-américaine. On y observe de nombreux séismes et des volcans comme ceux des Andes.",
          "questions": [
            "a) Comment appelle-t-on ce type de limite de plaques ? (1,5 pt)",
            "b) Quel type de volcanisme y trouve-t-on ? Décrivez ses caractéristiques. (2,5 pts)",
            "c) Distinguez foyer et épicentre d'un séisme. (2 pts)"
          ],
          "corrige": "• a) Une **zone de subduction** (mouvement de **convergence**).\n• b) Volcanisme **explosif** : magma visqueux riche en gaz, fortes explosions, nuées ardentes et cendres.\n• c) Le **foyer** est le point de rupture des roches en profondeur ; l'**épicentre** est situé à la verticale du foyer à la surface."
        },
        {
          "titre": "Exercice 2 — Météo et climat",
          "points": 4,
          "enonce": "Un ami affirme : « Il a gelé cette semaine, donc le réchauffement climatique n'existe pas ! »",
          "questions": [
            "a) Expliquez son erreur en distinguant météo et climat. (2 pts)",
            "b) Citez deux actions humaines qui renforcent l'effet de serre. (2 pts)"
          ],
          "corrige": "• a) Une semaine de gel relève de la **météorologie** (court terme, local). Le **climat** s'étudie sur au moins **30 ans** à grande échelle.\n• b) Combustion des énergies fossiles (charbon, pétrole, gaz pour transports/industrie) et déforestation (plus élevage intensif émetteur de méthane)."
        },
        {
          "titre": "Exercice 3 — Système nerveux",
          "points": 5,
          "enonce": "Un gardien de but voit le ballon partir vers la gauche et plonge pour l'arrêter.",
          "questions": [
            "a) Construisez la chaîne de commande du mouvement (récepteur → effecteur). (3 pts)",
            "b) Expliquez le rôle des synapses et citez un facteur qui ralentit le temps de réaction. (2 pts)"
          ],
          "corrige": "• a) **Ballon (stimulus)** → **œil (récepteur sensoriel)** → **nerf optique/sensitif** → **cerveau (centre nerveux)** → **nerf moteur** → **muscles (organes effecteurs)**.\n• b) Les synapses assurent le passage du message nerveux entre deux neurones grâce à des messagers chimiques. Facteurs ralentissants : **fatigue, manque de sommeil, alcool, drogues, téléphone/distraction**."
        },
        {
          "titre": "Exercice 4 — Génétique et immunité",
          "points": 5,
          "enonce": "Un élève souffre d'une angine virale et demande des antibiotiques.",
          "questions": [
            "a) Pourquoi le médecin refuse-t-il les antibiotiques ? (1,5 pt)",
            "b) Citez deux types de globules blancs (leucocytes) qui défendent le corps et leur rôle. (2 pts)",
            "c) Combien de chromosomes contient une cellule de la peau humaine ? Et un gamète ? (1,5 pt)"
          ],
          "corrige": "• a) Les antibiotiques n'agissent **que sur les bactéries**, jamais sur les virus.\n• b) **Phagocytes** (phagocytose rapide : avalent les microbes) ; **lymphocytes B** (produisent des anticorps spécifiques) ; **lymphocytes T** (détruisent les cellules infectées).\n• c) Cellule de peau : **46 chromosomes** (23 paires) ; gamète : **23 chromosomes**."
        }
      ]
    },
    {
      "id": "ex_en",
      "matiere": "anglais",
      "titre": "DS Complet 4ème — Anglais (A2+/B1)",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Read the text carefully: « Since 2022, Maya has lived in Bristol, England. Yesterday, while she was walking back from school, she found a lost dog near the park. She didn't leave it alone: she took it home and called the owner. \"It's the kindest thing I have ever done!\" she told her parents. »",
      "exercices": [
        {
          "titre": "Exercise 1 — Reading Comprehension",
          "points": 5,
          "enonce": "Answer in full sentences in English (or justify with a quote from the text).",
          "questions": [
            "a) How long has Maya lived in Bristol? (1,5 pt)",
            "b) What was she doing when she found the dog? (1,5 pt)",
            "c) Did she abandon the dog? Quote the text to justify. (2 pts)"
          ],
          "corrige": "• a) She has lived in Bristol **since 2022**.\n• b) She **was walking back from school** when she found the dog.\n• c) No, she didn't. Quote: *\"She didn't leave it alone: she took it home and called the owner.\"* "
        },
        {
          "titre": "Exercise 2 — Grammar (Tenses, Comparatives & Modals)",
          "points": 8,
          "enonce": "Choose or conjugate correctly.",
          "questions": [
            "a) Put the verbs in the right tense: « Last week, I (buy) ___ a ticket and I (see) ___ a great concert. » (2 pts)",
            "b) Choose *since* or *for*: « They have studied English ___ five years / ___ last September. » (2 pts)",
            "c) Complete with comparative/superlative: « Dogs are (friendly) ___ than cats, and this puppy is (good) ___ present ever! » (2 pts)",
            "d) Choose the right modal: « You (mustn't / don't have to) run in the corridors, it's forbidden! » / « You (should / can't) drink more water to stay healthy. » (2 pts)"
          ],
          "corrige": "• a) *Last week, I **bought** a ticket and I **saw** a great concert.*\n• b) ***for** five years* / ***since** last September*.\n• c) ***friendlier** than cats* / ***the best** present ever*.\n• d) ***mustn't*** (interdiction) / ***should*** (conseil)."
        },
        {
          "titre": "Exercise 3 — Writing (80 words)",
          "points": 7,
          "enonce": "Write a short paragraph (about 80 words) about an unforgettable day or trip you have experienced.",
          "questions": [
            "Requirements: use at least 3 verbs in the past simple, 1 sentence in *was/were + V-ing*, 1 *present perfect* sentence, and 2 linking words (first, then, however, finally…). (7 pts)"
          ],
          "corrige": "Self-grading rubric (/7):\n• 2 pts: story clear, rich vocabulary, ~80 words.\n• 2 pts: accurate past simple + 1 correct past continuous (*was/were + V-ing*).\n• 1,5 pt: 1 accurate *present perfect* sentence (*It's the best day I have ever had!*).\n• 1,5 pt: 2 linking words + clean spelling & punctuation."
        }
      ]
    },
    {
      "id": "ex_svt_volcans",
      "matiere": "svt",
      "titre": "DS Spécial SVT 4ème — Volcans, Séismes & Plaques",
      "dureeMin": 55,
      "totalPoints": 20,
      "contexte": "Sujet approfondi de Géologie 4ème. Utilise la méthode **O-S-C** (*J'observe / Je sais / J'en conclus*) et le vocabulaire scientifique exact (magma, lave, silice, viscosité, aléa, enjeu, foyer, épicentre).",
      "exercices": [
        {
          "titre": "Exercice 1 — Comparer deux volcans français (Piton de la Fournaise vs Montagne Pelée)",
          "points": 6,
          "enonce": "Doc. A : Au Piton de la Fournaise (La Réunion), des fontaines de lave rouge à 1 150 °C s'écoulent sur plusieurs kilomètres. Le volcan a des pentes douces.\nDoc. B : En 1902, la Montagne Pelée (Martinique) a projeté un panache noir et un nuage brûlant dévalant la pente à plus de 150 km/h, détruisant Saint-Pierre.",
          "questions": [
            "a) Identifie le type de volcanisme de chacun des deux volcans en justifiant par les documents (méthode O-S-C). (2 pts)",
            "b) Explique le rôle de la teneur en **silice** et des **gaz** dans cette différence d'éruption. (2,5 pts)",
            "c) Indique dans quel contexte géodynamique (point chaud ou subduction) se situe chacun de ces deux volcans. (1,5 pt)"
          ],
          "corrige": "• a) **Piton de la Fournaise** = volcanisme **effusif** (coulées fluides rouges, pentes douces). **Montagne Pelée** = volcanisme **explosif** (panache de cendres et **nuée ardente** ultra-rapide).\n• b) Un magma **pauvre en silice** est **fluide** : les gaz s'échappent facilement → éruption calme (effusive). Un magma **riche en silice** est **visqueux** : il piège les gaz, la pression monte jusqu'à l'explosion violente.\n• c) Piton de la Fournaise = **point chaud** ; Montagne Pelée (Antilles) = **zone de subduction**."
        },
        {
          "titre": "Exercice 2 — Prévoir une éruption et évaluer le risque",
          "points": 5,
          "enonce": "Un observatoire volcanologique relève autour d'un stratovolcan proche d'une ville de 200 000 habitants : 180 petits séismes en 24 h, un gonflement du sol de +4 cm mesuré au GPS et un doublement des émissions de $SO_2$.",
          "questions": [
            "a) Quelle est la cause la plus probable de ces trois signaux simultanés ? (2 pts)",
            "b) Calcule qualitativement le **risque volcanique** (aléa × enjeu) et propose une mesure de protection immédiate. (2 pts)",
            "c) Précise pourquoi on utilise le mot « magma » et non « lave » pour décrire la matière qui monte sous le volcan. (1 pt)"
          ],
          "corrige": "• a) Une **remontée de magma** vers la surface : elle fracture les roches (séismes), gonfle l'édifice (GPS) et libère des gaz ($SO_2$).\n• b) **Aléa fort** (signes d'éruption imminente sur un volcan explosif) × **Enjeu très fort** (200 000 habitants) = **RISQUE TRÈS ÉLEVÉ** → déclenchement du plan d'évacuation préventive et interdiction de la zone.\n• c) Sous terre, la roche fondue contient encore ses **gaz dissous** : c'est du **magma** (la **lave** est le magma dégazé en surface)."
        },
        {
          "titre": "Exercice 3 — Séisme : foyer, épicentre et échelles",
          "points": 4,
          "enonce": "Un séisme de magnitude 6,2 se produit à 15 km de profondeur. La ville A (située juste au-dessus) subit une intensité VIII, la ville B (à 80 km) ressent une intensité V.",
          "questions": [
            "a) Place les mots **foyer** et **épicentre** par rapport à la ville A et aux 15 km de profondeur. (1,5 pt)",
            "b) Pourquoi la magnitude reste-t-elle de 6,2 pour les deux villes alors que l'intensité change ? (1,5 pt)",
            "c) Cite une mesure parasismique utile dans une région à fort aléa sismique. (1 pt)"
          ],
          "corrige": "• a) Le **foyer** se trouve à **15 km de profondeur** (point de rupture sur la faille) ; l'**épicentre** est en surface au niveau de la **ville A**.\n• b) La **magnitude** mesure l'énergie totale libérée au foyer (**unique**) ; l'**intensité** mesure les dégâts en surface qui diminuent en s'éloignant de l'épicentre.\n• c) Normes de construction parasismiques, renforcement des ponts/écoles ou exercices d'évacuation."
        },
        {
          "titre": "Exercice 4 — Tectonique des plaques",
          "points": 5,
          "enonce": "Dans l'océan Atlantique, la dorsale crée 2 à 3 cm de plancher océanique par an. Dans le Pacifique, des plaques océaniques plongent dans des fosses profondes.",
          "questions": [
            "a) Nomme les deux types de mouvements de plaques décrits (divergence / convergence). (1,5 pt)",
            "b) Explique la différence mécanique entre la **lithosphère** et l'**asthénosphère**. (2 pts)",
            "c) Quel type de relief naît lorsque deux plaques **continentales** se rencontrent ? Donne un exemple. (1,5 pt)"
          ],
          "corrige": "• a) Dorsale atlantique = **divergence** (écartement). Fosse pacifique = **convergence** (**subduction**).\n• b) La **lithosphère** est **rigide** et cassante (~100 km) ; l'**asthénosphère** en dessous est **solide mais ductile** (déformable très lentement).\n• c) Une **chaîne de montagnes** (ex. **Himalaya** ou **Alpes**)."
        }
      ]
    }
  ]
};
