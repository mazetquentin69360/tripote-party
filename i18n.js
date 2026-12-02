/* v57 : langue FR / EN. Le jeu est écrit en français ; en anglais on traduit les textes affichés, au fil de l'eau.
   Les zones translate="no" (pseudos) et les noms des personnages restent tels quels. */
(function () {
  const D = Object.create(null);
  const add = (s) => s.trim().split('\n').forEach((l) => { const i = l.indexOf('|'); if (i > 0) D[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
  /* ── accueil, salon, table ── */
  add(`
Créer une partie|Create a game
Rejoindre|Join
CODE|CODE
🤖 Jouer contre des bots|🤖 Play against bots
⚙️ Réglages|⚙️ Settings
❓ Règles|❓ Rules
🏅 Trophées|🏅 Trophies
3 à 6 joueurs · entre potes|3 to 6 players · with friends
🐞 Un bug ? Signale-le|🐞 Found a bug? Report it
Touche pour passer|Tap to skip
‹ Retour|‹ Back
Salon|Lobby
CODE DE LA PARTIE|GAME CODE
🔗 Lien|🔗 Link
📷 QR code|📷 QR code
Mode|Mode
Classique|Classic
👥 Équipes|👥 Teams
⚙️ Options · table et bots|⚙️ Options · table and bots
+ Ajouter un bot|+ Add a bot
Lancer|Start
Écris un message…|Write a message…
Envoyer|Send
Bien joué !|Well played!
Vite !|Hurry!
Thème|Theme
Niveau des bots|Bot level
OK|OK
⚙️ Options du salon|⚙️ Lobby options
Table|Table
Durée du tour|Turn time
Ton profil|Your profile
Ton prénom ou pseudo|Your name or nickname
Choisis ton personnage|Pick your character
C'est parti|Let's go
Facile|Easy
Moyen|Medium
Difficile|Hard
Très dur|Expert
Néon|Neon
Maison hantée|Haunted house
Noël|Christmas
Pâques|Easter
Saint-Valentin|Valentine
Plage|Beach
Ski|Ski
Les Enfers|Inferno
Jungle|Jungle
Espace|Space
Pirates|Pirates
Cyberpunk|Cyberpunk
Far West|Wild West
Moyen-Âge|Middle Ages
Musique|Music
Quitter|Quit
Quitter ?|Quit?
Raté|Missed
Raté !|Missed!
Oups !|Oops!
Toi|You
toi|you
Joueur|Player
Cartes du milieu|Middle cards
CARTES DU MILIEU|MIDDLE CARDS
Retournées|Revealed
◀ La plus basse|◀ Lowest
La plus haute ▶|Highest ▶
Touche|Tap
👆 Touche|👆 Tap
À toi !|Your turn!
C'est à toi !|Your turn!
C'EST PARTI !|LET'S GO!
VS|VS
Centre de la table|Middle of the table
Ta main|Your hand
Sa main|Their hand
Tu fais|You made
fait|made
📡 Connexion perdue… reconnexion en cours|📡 Connection lost… reconnecting
⏱ Sans limite|⏱ No limit
⚠ Plus que 10 s !|⚠ Only 10 s left!
Bleue|Blue
Rouge|Red
Jaune|Yellow
🤖 Bot|🤖 Bot
Attendre|Wait
Réseau indisponible|Network unavailable
Création du salon…|Creating the lobby…
Lien copié : envoie-le à tes potes|Link copied: send it to your friends
Copie le lien et envoie-le|Copy the link and send it
Rejoins ma partie de Tripote Party !|Join my Tripote Party game!
Scanne avec l'appareil photo|Scan with your camera
Équipes : 4 ou 6 joueurs, 2 par équipe|Teams: 4 or 6 players, 2 per team
Il faut 3 joueurs minimum|You need at least 3 players
6 joueurs maximum|6 players maximum
Partie déjà lancée|Game already started
Connexion impossible pour l'instant|Cannot connect right now
Entre le code à 4 lettres|Enter the 4-letter code
Connexion…|Connecting…
L'hôte a quitté la partie|The host left the game
Connexion perdue : touche ✕ pour quitter|Connection lost: tap ✕ to quit
Connexion perdue… je me reconnecte|Connection lost… reconnecting
Partie introuvable (code ou connexion bloquée)|Game not found (wrong code or blocked connection)
Reconnexion…|Reconnecting…
Je te remets dans la partie…|Putting you back in the game…
Rapport copié : colle-le dans la discussion|Report copied: paste it in the chat
Sélectionne le texte et copie-le|Select the text and copy it
🐞 Rapport de bug (à me coller)|🐞 Bug report (paste it to me)
Rejouer|Play again
Accueil|Home
L'hôte peut relancer une partie.|The host can start a new game.
Bravo, c'est toi !|Well done, you win!
Trio de 7 : victoire immédiate !|Trio of 7: instant win!
3 trios pour l'équipe|3 trios for the team
3 trios réussis|3 trios completed
`);
  /* ── règles et tutoriel ── */
  add(`
Règles de Tripote Party|Tripote Party rules
But :|Goal:
faire|make
3 trios|3 trios
(ou un trio de 7 = victoire immédiate).|(or a trio of 7 = instant win).
Mode Équipes :|Team mode:
4 ou 6 joueurs, 2 par équipe. Les trios de l'équipe s'additionnent :|4 or 6 players, 2 per team. Team trios add up:
3 trios pour l'équipe|3 trios for the team
(ou un trio de 7). Les coéquipiers jouent en alternance avec les autres équipes.|(or a trio of 7). Teammates play in turn with the other teams.
Un trio :|A trio:
3 cartes du même numéro.|3 cards with the same number.
À ton tour :|On your turn:
retourne des cartes une par une (3 maximum) : la plus petite ou la plus grande de la main d'un joueur, ou une carte du centre de la table.|flip cards one at a time (3 max): the lowest or highest of a player's hand, or a card from the middle.
Si la carte retournée a le même numéro que la précédente, continue ! Sinon, c'est raté : tout se retourne et c'est au suivant.|If the card matches the previous one, keep going! Otherwise you miss: cards flip back and the next player plays.
3 cartes identiques retournées =|3 matching cards revealed =
trio gagné|trio won
: tu gardes les cartes.|: you keep the cards.
Chaque main est triée du plus petit au plus grand : on ne peut prendre que ses deux bouts. Tes propres cartes identiques comptent aussi.|Each hand is sorted low to high: only its two ends can be taken. Your own matching cards count too.
Temps par tour : 30 s (réglable : 15, 30, 45, 60 s ou sans limite). En ligne : un code à partager, 3 à 6 joueurs.|Turn time: 30 s (adjustable: 15, 30, 45, 60 s or no limit). Online: share a code, 3 to 6 players.
Compris|Got it
Le but du jeu|The goal
Faire 3 trios avant les autres. Un trio de 7 = victoire immédiate !|Make 3 trios before the others. A trio of 7 = instant win!
3 cartes du même numéro = 1 trio|3 cards with the same number = 1 trio
🏆 Trio de 7 : tu gagnes tout de suite|🏆 Trio of 7: you win right away
À ton tour|Your turn
Retourne jusqu'à 3 cartes : la plus petite ou la plus grande de la main d'un joueur, ou une carte du centre.|Flip up to 3 cards: the lowest or highest of a player's hand, or a middle card.
Main d'un joueur (triée)|A player's hand (sorted)
👆 seulement les deux bouts : la plus petite ou la plus grande|👆 only both ends: the lowest or the highest
Même numéro ? Continue !|Same number? Keep going!
Si la carte retournée est identique à la précédente, tu continues. Sinon, c'est raté.|If the card matches the previous one, keep going. Otherwise you miss.
✅ 5, 5, 5 : trio gagné, tu gardes les cartes|✅ 5, 5, 5: trio won, you keep the cards
❌ 5 puis 9 : raté, tout se retourne, au suivant|❌ 5 then 9: missed, cards flip back, next player
Le temps et les équipes|Time and teams
30 secondes par tour (réglable). En ligne : un code à 4 lettres, 3 à 6 joueurs. En mode Équipes : 3 trios pour l'équipe.|30 seconds per turn (adjustable). Online: a 4-letter code, 3 to 6 players. Team mode: 3 trios for the team.
⏱ 30 s|⏱ 30 s
👥 3 à 6|👥 3 to 6
Invite tes potes avec le code, le lien WhatsApp ou le QR code|Invite friends with the code, the WhatsApp link or the QR code
Équipes : les trios s'additionnent|Teams: trios add up
Suivant ›|Next ›
🎓 Essayer en vrai|🎓 Try it
Règles écrites|Written rules
Fermer|Close
🎓 Essaie !|🎓 Try it!
Main du bot (triée)|Bot's hand (sorted)
Centre|Middle
Ta main (triée)|Your hand (sorted)
1/3 · Touche la|1/3 · Tap the bot's
plus petite carte|lowest card
du bot (la première à gauche).|(the first on the left).
✅ C'est un 5 ! 2/3 · Même numéro ? Cherche un autre 5 : touche une carte du|✅ It's a 5! 2/3 · Same number? Find another 5: tap a card in the
centre|middle
✅ Un autre 5 ! 3/3 · Dernière : touche ta propre|✅ Another 5! 3/3 · Last one: tap your own
TRIO de 5 !|TRIO of 5!
Tu gardes les 3 cartes. Tu sais jouer !|You keep the 3 cards. You know how to play!
Super, merci !|Great, thanks!
`);
  /* ── réglages ── */
  add(`
Son|Sound
🎵 Musique|🎵 Music
Coupe la musique seule, les bruitages restent|Turns off music only, sound effects stay
Volume musique|Music volume
Volume bruitages|Effects volume
📳 Vibration|📳 Vibration
Non disponible sur cet appareil|Not available on this device
Confort|Comfort
🔋 Mode économie|🔋 Battery saver
Moins d'animations, batterie préservée|Fewer animations, saves battery
👁️ Mode daltonien|👁️ Color-blind mode
Couleurs contrastées et un symbole par numéro|High-contrast colors and a symbol per number
🚪 Confirmer avant de quitter|🚪 Confirm before quitting
Il faut toucher ✕ deux fois|Tap ✕ twice to quit
🤖 Mon thème contre les bots|🤖 My theme against bots
Sinon la table reste Néon|Otherwise the table stays Neon
Langue|Language
`);
  /* ── profil ── */
  add(`
👤 Mon profil|👤 My profile
✏️ Nom et personnage|✏️ Name and character
💭 Mon statut|💭 My status
Ex. : Roi du trio de 7|E.g. King of the 7 trio
🎖️ Mon titre|🎖️ My title
🖼️ Cadre d'avatar|🖼️ Avatar frame
Aucun|None
Bronze|Bronze
Argent|Silver
Or|Gold
Feu|Fire
Glace|Ice
Coupe|Cup
Arc-en-ciel|Rainbow
Légende|Legend
Toujours disponible|Always available
📊 Mes chiffres|📊 My stats
Parties|Games
Victoires|Wins
Réussite|Win rate
❤️ Mon trio préféré|❤️ My favorite trio
Fais ton premier trio pour le découvrir.|Make your first trio to find out.
🥇 Mes records|🥇 My records
Meilleure série|Best streak
Victoire la plus rapide|Fastest win
Partie la plus longue|Longest game
Trios en une partie|Trios in one game
Cartes retournées en une partie|Cards flipped in one game
Victoire avec le moins de ratés|Win with fewest misses
Parties en un jour|Games in one day
Jours de suite|Days in a row
🪟 Ma vitrine|🪟 My showcase
Épingle tes 3 plus beaux trophées.|Pin your 3 best trophies.
📌 Choisir mes trophées|📌 Choose my trophies
🗝️ Personnages secrets|🗝️ Secret characters
Choisi|Selected
Toucher pour jouer avec|Tap to play as
💾 Sauvegarde par code|💾 Save with a code
Le code contient ton profil, tes trophées, tes records et tes réglages. Garde-le ou colle-le sur un autre téléphone.|The code holds your profile, trophies, records and settings. Keep it or paste it on another phone.
📤 Exporter mon code|📤 Export my code
📥 Importer un code|📥 Import a code
📋 Copier le code|📋 Copy the code
Colle ton code ici|Paste your code here
Vérifier le code|Check the code
❌ Code invalide ou incomplet.|❌ Invalid or incomplete code.
Il remplacera le profil de ce téléphone.|It will replace the profile on this phone.
Remplacer mon profil|Replace my profile
Profil importé|Profile imported
Import impossible|Import failed
Code copié|Code copied
Statut enregistré|Status saved
3 trophées maximum|3 trophies maximum
📌 Ma vitrine|📌 My showcase
Aucun trophée pour l'instant : joue une partie !|No trophy yet: play a game!
`);
  /* ── trophées : interface ── */
  add(`
Défis|Challenges
Bientôt|Soon
Tous|All
Expert|Expert
Exploits|Feats
Prestige|Prestige
Trios|Trios
Numéros|Numbers
Séries|Streaks
Équipes|Teams
En ligne|Online
Thèmes|Themes
Profil|Profile
Fun|Fun
Collection|Collection
Trophée secret|Secret trophy
À toi de le trouver…|Find it yourself…
Tous les niveaux obtenus !|All levels earned!
Joue une partie pour voir tes prochains trophées.|Play a game to see your next trophies.
Rien ici pour l'instant.|Nothing here yet.
Apprenti|Apprentice
Retourneur|Flipper
Chasseur de trios|Trio hunter
Fin limier|Sleuth
Pro du trio|Trio pro
Mémoire d'éléphant|Elephant memory
Maître des cartes|Card master
Grand Tripoteur|Grand Tripoteur
Mythe vivant|Living myth
Dieu du Trio|Trio god
Niveau supérieur !|Level up!
Défis du jour|Daily challenges
Pas de trio|No trio
Défi de la semaine|Weekly challenge
Les défis changent chaque jour et chaque lundi.|Challenges change every day and every Monday.
`);
  /* ── trophées : noms ── */
  add(`
Vainqueur|Winner
Bon perdant|Good loser
Fidèle|Loyal
Assidu|Regular
Journée de folie|Crazy day
Saisonnier|Seasonal
Temps de jeu|Play time
Sortie dramatique|Dramatic exit
Grande tablée|Full table
Victoire éclair|Lightning win
Marathon|Marathon
Domination|Domination
Oiseau de nuit|Night owl
Casseur de bots|Bot breaker
Chance du 7|Lucky 7
Retourneur de cartes|Card flipper
Fan du raté|Miss fan
Sans faute|Flawless
Si près du but|So close
Série de victoires|Winning streak
Persévérant|Persistent
Équipier|Teammate
Esprit d'équipe|Team spirit
Duo gagnant (4 joueurs)|Winning duo (4 players)
Trio d'équipes (6 joueurs)|Three teams (6 players)
Bots Facile|Easy bots
Bots Moyen|Medium bots
Bots Difficile|Hard bots
Entre potes|With friends
Champion en ligne|Online champion
Maître du salon|Lobby master
Ambassadeur|Ambassador
Revenant|Comeback kid
Bavard|Chatterbox
Globe-trotter des thèmes|Theme globetrotter
Tous les thèmes gagnés|Every theme won
Caméléon|Chameleon
Élève|Student
Nouveau nom|New name
Élève appliqué|Diligent student
Chasseur de bugs|Bug hunter
Curieux de trophées|Trophy curious
Bricoleur|Tinkerer
Réglages avancés|Advanced settings
Lien partagé|Link shared
Message WhatsApp|WhatsApp message
Scan et go|Scan and go
Parole de joueur|Player's word
Beau cadre|Nice frame
Sauvegardé|Saved
Spectateur|Spectator
Les gros|Big ones
Les petits|Little ones
Chanceux|Lucky
Lève-tôt|Early bird
Pause déjeuner|Lunch break
L'heure du goûter|Snack time
Apéro cartes|Happy hour
Week-end détente|Lazy weekend
Lundi courage|Monday courage
Vendredi soir|Friday night
Père Noël|Santa
Réveillon|New Year's Eve
Bonne année !|Happy New Year!
Cupidon|Cupid
Poisson d'avril|April Fool
Fête de la musique|Music day
Feu d'artifice|Fireworks
Halloween|Halloween
Rentrée|Back to school
Tous les numéros|Every number
Toutes les tablées|Every table size
Cerveau d'or|Golden brain
Légende du Trio|Trio legend
Immortel|Immortal
Hat-trick express|Express hat-trick
Dompteur de bots|Bot tamer
Même pas peur|Fearless
Plus malin que la machine|Smarter than the machine
Sept en enfer|Seven in hell
Intouchable|Untouchable
Remontada|Comeback
Premier servi|First served
Coup double|Double strike
Roi du milieu|King of the middle
Dans ma poche|In my pocket
Pickpocket|Pickpocket
Puzzle|Puzzle
Sang-froid|Cool head
Défi accepté|Challenge accepted
Journée parfaite|Perfect day
Objectif de la semaine|Weekly goal
Montée en grade|Rank up
Chasseur de secrets|Secret hunter
Collectionneur|Collector
Vitrine|Showcase
Bien titré|Well titled
Déménagement|Moving day
Hello!|Hello!
`);
  /* ── trophées : conditions fixes ── */
  add(`
Gagner au moins une partie sur chacun des 18 thèmes|Win at least one game on each of the 18 themes
Changer ton pseudo|Change your nickname
Réussir le mini-tutoriel|Complete the mini tutorial
Utiliser le bouton « Un bug ? »|Use the “Found a bug?” button
Ouvrir la page des trophées|Open the trophy page
Changer un réglage|Change a setting
Partager le lien d'invitation|Share the invite link
Inviter par WhatsApp|Invite via WhatsApp
Afficher le QR code|Show the QR code
Écrire un statut sur ton profil|Write a status on your profile
Choisir un cadre d'avatar|Pick an avatar frame
Exporter ton profil|Export your profile
Finir une partie sans faire de trio|Finish a game without a trio
Gagner avec 3 trios de numéros tous différents|Win with 3 trios of different numbers
Gagner avec trois trios de 9 ou plus|Win with three trios of 9 or more
Gagner avec trois trios de 3 ou moins|Win with three trios of 3 or less
Gagner malgré 10 ratés ou plus|Win despite 10 or more misses
Finir une partie entre 5 h et 8 h|Finish a game between 5 and 8 am
Finir une partie entre 12 h et 14 h|Finish a game between 12 and 2 pm
Finir une partie entre 16 h et 17 h|Finish a game between 4 and 5 pm
Finir une partie entre 18 h et 20 h|Finish a game between 6 and 8 pm
Jouer un samedi ou un dimanche|Play on a Saturday or Sunday
Jouer un lundi|Play on a Monday
Jouer un vendredi après 18 h|Play on a Friday after 6 pm
Jouer le 24 ou le 25 décembre|Play on December 24 or 25
Jouer le 31 décembre|Play on December 31
Jouer le 1er janvier|Play on January 1
Jouer le 14 février|Play on February 14
Jouer le 1er avril|Play on April 1
Jouer le 21 juin|Play on June 21
Jouer le 14 juillet|Play on July 14
Jouer le 31 octobre|Play on October 31
Jouer le 1er septembre|Play on September 1
Réussir au moins un trio de chaque numéro, de 1 à 12|Make at least one trio of every number, 1 to 12
Gagner à 3, 4, 5 et 6 joueurs|Win with 3, 4, 5 and 6 players
Gagner contre des bots Facile, Moyen et Difficile|Beat Easy, Medium and Hard bots
Gagner 500 parties|Win 500 games
Gagner 15 parties d'affilée|Win 15 games in a row
Gagner en moins de 2 minutes|Win in under 2 minutes
Battre des bots Très dur avec un trio de 7|Beat Expert bots with a trio of 7
Battre des bots Très dur sans aucun raté|Beat Expert bots without a miss
Épingler 3 trophées sur ton profil|Pin 3 trophies on your profile
Choisir un titre sur ton profil|Pick a title on your profile
Importer un profil avec un code|Import a profile with a code
Jouer en anglais|Play in English
Battre des bots Très dur|Beat Expert bots
Termine 2 parties|Finish 2 games
Termine 3 parties|Finish 3 games
Gagne 1 partie|Win 1 game
Gagne 2 parties|Win 2 games
Réussis 3 trios|Make 3 trios
Réussis 6 trios|Make 6 trios
Réussis un trio de 1 à 4|Make a trio from 1 to 4
Réussis un trio de 9 à 12|Make a trio from 9 to 12
Réussis un trio de 5 à 8|Make a trio from 5 to 8
Termine 1 partie contre des bots Difficile ou Très dur|Finish 1 game against Hard or Expert bots
Termine 1 partie à 5 ou 6 joueurs|Finish 1 game with 5 or 6 players
Gagne avec 4 ratés ou moins|Win with 4 misses or fewer
Gagne 6 parties cette semaine|Win 6 games this week
Réussis 20 trios cette semaine|Make 20 trios this week
Termine 12 parties cette semaine|Finish 12 games this week
Termine 4 parties contre des bots Difficile ou Très dur|Finish 4 games against Hard or Expert bots
`);
  /* ── victoires par monde ── */
  add(`
VICTOIRE|VICTORY
VICTOIRE !|VICTORY!
VICTOIRE HANTÉE|HAUNTED WIN
JOYEUSE VICTOIRE|MERRY VICTORY
VICTOIRE EN OR|GOLDEN WIN
COUP DE CŒUR|LOVE STRUCK
VICTOIRE AU SOLEIL|SUNNY VICTORY
SOMMET ATTEINT|SUMMIT REACHED
VICTOIRE INFERNALE|INFERNAL WIN
ROI DE LA JUNGLE|JUNGLE KING
VICTOIRE COSMIQUE|COSMIC VICTORY
TRÉSOR GAGNÉ|TREASURE WON
SYSTÈME VAINCU|SYSTEM BEATEN
LOI DE L'OUEST|LAW OF THE WEST
SACRE ROYAL|ROYAL CROWNING
La salle néon est en feu|The neon room is on fire
Même les fantômes applaudissent|Even the ghosts are clapping
Le plus beau cadeau sous le sapin|The best gift under the tree
Tu as trouvé l'œuf d'or|You found the golden egg
La victoire est tombée amoureuse|Victory fell in love
La plus grosse vague du jour|The biggest wave of the day
Tout en haut de la montagne|All the way to the top
Le volcan entre en éruption|The volcano is erupting
Toute la jungle rugit|The whole jungle roars
Décollage vers les étoiles|Lift-off to the stars
Tout le butin est pour toi, moussaillon|All the loot is yours, sailor
Victoire téléchargée à 100 %|Victory 100% downloaded
La ville n'a plus qu'un shérif|There's only one sheriff in town
Longue vie à la couronne|Long live the crown
`);
  const w = (n, one, many) => n + ' ' + (+n === 1 ? one : many);
  const UNIT = { 'partie': 'game', 'parties': 'games' };
  /* motifs : les morceaux capturés sont retraduits */
  const P = [];
  /* ── v58 : jetons, boutique, équipes, trophées du jour, nouveaux mondes ── */
  add(`
Océan|Ocean
Pays des bonbons|Candy land
Égypte ancienne|Ancient Egypt
Dinosaures|Dinosaurs
ROI DES MERS|KING OF THE SEAS
Tout l'océan fait la fête|The whole ocean is partying
SUCRÉE VICTOIRE|SWEET VICTORY
Il pleut des bonbons|It's raining candy
VICTOIRE DE PHARAON|PHARAOH'S VICTORY
Les pyramides s'illuminent|The pyramids light up
VICTOIRE GÉANTE|GIANT VICTORY
Même le T-Rex applaudit|Even the T-Rex is clapping
Mode Équipes|Team mode
👥 Mode Équipes|👥 Team mode
Boutique|Shop
🎭 Boutique|🎭 Shop
Boutique des personnages|Character shop
🎭 Boutique des personnages|🎭 Character shop
Trophées|Trophies
jetons|tokens
Offert|Free
Commun|Common
Atypique|Uncommon
Ultra rare|Ultra rare
Rare|Rare
Épique|Epic
Légendaire|Legendary
Secret|Secret
Tous|All
À moi|Mine
À toi|Yours
✅ Choisi|✅ Selected
🗝️ Secret|🗝️ Secret
Gagne des trophées pour avoir plus de jetons.|Win trophies to get more tokens.
🏅 Voir les trophées du jour|🏅 See today's trophies
Débloquer|Unlock
Retour|Back
Chaque trophée rapporte des jetons : 🥉 1 · 🥈 2 · 🥇 4 · 🏆 10. Les trophées du jour et le mode Équipes en donnent aussi. Plus tu débloques de personnages, plus les prix montent un peu. 100 % gratuit.|Every trophy gives tokens: 🥉 1 · 🥈 2 · 🥇 4 · 🏆 10. Daily trophies and Team mode give some too. The more characters you unlock, the more prices rise a little. 100% free.
Personnage choisi|Character selected
🎉 Nouveau personnage débloqué !|🎉 New character unlocked!
Pas assez de jetons|Not enough tokens
Les Requins|The Sharks
Les Dragons|The Dragons
Les Lions|The Lions
Bronze|Bronze
Platine|Platinum
Diamant|Diamond
Champions|Champions
Format|Format
2 contre 2|2 vs 2
2 contre 2 contre 2|2 vs 2 vs 2
Mon partenaire|My partner
⚔️ Jouer maintenant|⚔️ Play now
🌐 Avec mes potes (code)|🌐 With friends (code)
Ce que tu gagnes|What you win
🏆 Victoire : +30 pts et +12 🪙|🏆 Win: +30 pts and +12 🪙
💪 Défaite : +8 pts et +3 🪙 (on ne perd jamais de points)|💪 Loss: +8 pts and +3 🪙 (you never lose points)
✨ Chacun de tes trios : +3 pts|✨ Each of your trios: +3 pts
🎁 Passe décisive (trio avec une carte de la main de ton partenaire, ou l'inverse) : +3 pts et +1 🪙|🎁 Assist (a trio using a card from your partner's hand, or the other way round): +3 pts and +1 🪙
🎯 Mission secrète réussie : +10 pts et +4 🪙|🎯 Secret mission completed: +10 pts and +4 🪙
🤖 Bots plus forts = plus de points|🤖 Stronger bots = more points
Réussissez une passe décisive|Make an assist
Chacun de vous deux marque un trio|You both score a trio
Marquez le premier trio de la partie|Score the first trio of the game
Réussis 2 trios toi-même|Make 2 trios yourself
Gagnez en laissant 1 trio maximum à chaque adversaire|Win while each opponent gets 1 trio at most
Ton partenaire marque un trio|Your partner scores a trio
Ta mission|Your mission
Distribution des cartes|Dealing the cards
🎁 PASSE DÉCISIVE !|🎁 ASSIST!
🙌 Bravo partenaire !|🙌 Nice one, partner!
🎁 Passe adverse|🎁 Opponent assist
🔥 BALLE DE MATCH pour vous !|🔥 MATCH POINT for you!
⚠️ Balle de match adverse !|⚠️ Opponent match point!
points de ligue|league points
passes|assists
passe|assist
✅ Mission réussie|✅ Mission completed
❌ Mission ratée|❌ Mission failed
MVP :|MVP:
Toi !|You!
Du jour|Daily
Trophées du jour|Daily trophies
Coffre des 3 trophées|3-trophy chest
Mes 7 derniers jours|My last 7 days
Trophée de la semaine|Weekly trophy
Les trophées changent chaque jour et chaque lundi.|Trophies change every day and every Monday.
Passeur|Playmaker
Homme du match|Man of the match
Mission accomplie|Mission accomplished
Grimpeur de ligue|League climber
Recruteur|Recruiter
Rendez-vous quotidien|Daily date
Termine 1 partie|Finish 1 game
Réussis 2 trios|Make 2 trios
Retourne 15 cartes|Flip 15 cards
Termine 1 partie en équipe|Finish 1 team game
Réussis 4 trios|Make 4 trios
Retourne 45 cartes|Flip 45 cards
Gagne 1 partie en équipe|Win 1 team game
Réussis 7 trios|Make 7 trios
Termine 2 parties contre des bots Difficile ou Très dur|Finish 2 games against Hard or Expert bots
Termine 2 parties à 5 ou 6 joueurs|Finish 2 games with 5 or 6 players
Termine 3 parties en équipe|Finish 3 team games
Termine 6 parties en équipe cette semaine|Finish 6 team games this week
Gagner 10 trophées du jour|Win 10 daily trophies
`);
  add(`
Partie introuvable : l'hôte doit garder le jeu ouvert (sinon code ou réseau bloqué)|Game not found: the host must keep the game open (or wrong code / blocked network)
L'hôte a une autre version : il doit recharger la page|The host has another version: they need to reload the page
`);
  const rx = (r, f) => P.push([r, f]);
  rx(/^(.+) a une autre version : recharger la page$/, (m, n) => n + ' has another version: reload the page');
  rx(/^(✅ Mission réussie|❌ Mission ratée) · (.+)$/, (m, a, b) => t(a) + ' · ' + t(b));
  /* v58 */
  const LG = { Bronze: 'Bronze', Argent: 'Silver', Or: 'Gold', Platine: 'Platinum', Diamant: 'Diamond', Champions: 'Champions' };
  rx(/^(\S+ )?Ligue (\S+) · (\d+) pts$/, (m, i, a, n) => (i || '') + (LG[a] || a) + ' league · ' + n + ' pts');
  rx(/^Ligue (\S+)$/, (m, a) => (LG[a] || a) + ' league');
  rx(/^(\S+ )?Promotion : Ligue (\S+) !$/, (m, i, a) => (i || '') + 'Promoted: ' + (LG[a] || a) + ' league!');
  rx(/^Argent$/, () => 'Silver');
  rx(/^(\d+) \/ (\d+) pts · à la montée : \+(\d+) 🪙$/, (m, a, b, c) => a + ' / ' + b + ' pts · promotion bonus: +' + c + ' 🪙');
  rx(/^(\d+) pts · sommet atteint !$/, (m, a) => a + ' pts · top reached!');
  rx(/^(\d+) \/ (\d+) débloqués$/, (m, a, b) => a + ' / ' + b + ' unlocked');
  rx(/^(\S+ )?Boutique (\d+ \/ \d+)$/, (m, i, a) => (i || '') + 'Shop ' + a);
  rx(/^Il te manque$/, () => 'You need');
  rx(/^Prix :$/, () => 'Price:');
  rx(/^· il te restera (\d+) 🪙$/, (m, a) => '· you will have ' + a + ' 🪙 left');
  rx(/^⏳ Nouveaux trophées dans (.+)$/, (m, a) => '⏳ New trophies in ' + a);
  rx(/^(\S+ )?Trophée du jour : (.+?) · \+(\d+) 🪙$/, (m, i, a, n) => (i || '') + 'Daily trophy: ' + t(a) + ' · +' + n + ' 🪙');
  rx(/^(\S+ )?Les 3 trophées du jour ! \+(\d+) 🪙$/, (m, i, n) => (i || '') + 'All 3 daily trophies! +' + n + ' 🪙');
  rx(/^(\S+ )?Trophée de la semaine ! \+(\d+) 🪙$/, (m, i, n) => (i || '') + 'Weekly trophy! +' + n + ' 🪙');
  rx(/^Réussir (\d+) passes? décisives? en équipe$/, (m, n) => 'Make ' + w(n, 'team assist', 'team assists'));
  rx(/^Être MVP (\d+) fois en équipe$/, (m, n) => 'Be team MVP: ' + w(n, 'time', 'times'));
  rx(/^Réussir (\d+) missions? d'équipe$/, (m, n) => 'Complete ' + w(n, 'team mission', 'team missions'));
  rx(/^Atteindre (\d+) points de ligue$/, (m, n) => 'Reach ' + n + ' league points');
  rx(/^Débloquer (\d+) personnages? avec des jetons$/, (m, n) => 'Unlock ' + w(n, 'character', 'characters') + ' with tokens');
  rx(/^Gagner (\d+) trophées? du jour$/, (m, n) => 'Win ' + w(n, 'daily trophy', 'daily trophies'));
  rx(/^Gagner les 3 trophées du jour (\d+) fois$/, (m, n) => 'Win all 3 daily trophies: ' + w(n, 'time', 'times'));
  rx(/^Gagner (\d+) trophées? de la semaine$/, (m, n) => 'Win ' + w(n, 'weekly trophy', 'weekly trophies'));
  rx(/^· (Facile|Moyen|Difficile|Très dur)$/, (m, a) => '· ' + t(a));
  rx(/^(\d+) victoires?$/, (m, n) => w(n, 'win', 'wins'));
  rx(/^🏆 (\d+) victoires?$/, (m, n) => '🏆 ' + w(n, 'win', 'wins'));
  rx(/^🎮 (\d+) parties?$/, (m, n) => '🎮 ' + w(n, 'game', 'games'));
  rx(/^Niv\. (\d+)(.*)$/, (m, n, r) => 'Lv. ' + n + t(r));
  rx(/^🔒 Niv\. (\d+)$/, (m, n) => '🔒 Lv. ' + n);
  rx(/^Niveau (\d+)(?: : (.+?))?( !)?$/, (m, n, a, e) => 'Level ' + n + (a ? ': ' + t(a) : '') + (e ? '!' : ''));
  rx(/^(\d+) \/ (\d+) XP avant le niveau (\d+)$/, (m, a, b, c) => a + ' / ' + b + ' XP to level ' + c);
  rx(/^Trophées sur (\d+)$/, (m, n) => 'Trophies of ' + n);
  rx(/^Trio de (\d+)$/, (m, n) => 'Trio of ' + n);
  rx(/^(.+) · réussi (\d+) fois$/, (m, a, n) => a + ' · made ' + w(n, 'time', 'times'));
  rx(/^Maître (.+)$/, (m, a) => t(a) + ' master');
  rx(/^Bienvenue : (.+)$/, (m, a) => 'Welcome: ' + t(a));
  rx(/^Vainqueur à (\d) joueurs$/, (m, n) => n + '-player winner');
  rx(/^Jouer une partie sur la table (.+)$/, (m, a) => 'Play a game on the ' + t(a) + ' table');
  rx(/^Gagner (\d+) parties? sur la table (.+)$/, (m, n, a) => 'Win ' + w(n, 'game', 'games') + ' on the ' + t(a) + ' table');
  rx(/^Gagner (\d+) parties? contre des bots (Facile|Moyen|Difficile|Très dur)$/, (m, n, a) => 'Win ' + w(n, 'game', 'games') + ' against ' + t(a) + ' bots');
  rx(/^Gagner (\d+) parties? contre des bots$/, (m, n) => 'Win ' + w(n, 'game', 'games') + ' against bots');
  rx(/^Terminer (\d+) parties? contre des bots Très dur$/, (m, n) => 'Finish ' + w(n, 'game', 'games') + ' against Expert bots');
  rx(/^Réussir (\d+) trios? contre des bots Très dur$/, (m, n) => 'Make ' + w(n, 'trio', 'trios') + ' against Expert bots');
  rx(/^Terminer (\d+) parties?$/, (m, n) => 'Finish ' + w(n, 'game', 'games'));
  rx(/^Gagner (\d+) parties? d'affilée$/, (m, n) => 'Win ' + w(n, 'game', 'games') + ' in a row');
  rx(/^Perdre (\d+) parties? d'affilée et revenir quand même$/, (m, n) => 'Lose ' + w(n, 'game', 'games') + ' in a row and still come back');
  rx(/^Gagner (\d+) parties? à (\d) joueurs$/, (m, n, k) => 'Win ' + w(n, 'game', 'games') + ' with ' + k + ' players');
  rx(/^Gagner (\d+) parties? en Équipes à (\d)$/, (m, n, k) => 'Win ' + w(n, 'team game', 'team games') + ' with ' + k + ' players');
  rx(/^Gagner (\d+) parties? en Équipes$/, (m, n) => 'Win ' + w(n, 'team game', 'team games'));
  rx(/^Finir (\d+) parties? en mode Équipes$/, (m, n) => 'Finish ' + w(n, 'team game', 'team games'));
  rx(/^Gagner (\d+) parties? en ligne$/, (m, n) => 'Win ' + w(n, 'online game', 'online games'));
  rx(/^Finir (\d+) parties? en ligne$/, (m, n) => 'Finish ' + w(n, 'online game', 'online games'));
  rx(/^Organiser (\d+) parties? en ligne$/, (m, n) => 'Host ' + w(n, 'online game', 'online games'));
  rx(/^Gagner (\d+) parties? \(.*\)$/, (m, n) => 'Win ' + w(n, 'game', 'games'));
  rx(/^Perdre (\d+) parties? \(et rester souriant\)$/, (m, n) => 'Lose ' + w(n, 'game', 'games') + ' (and keep smiling)');
  rx(/^Gagner (\d+) parties?$/, (m, n) => 'Win ' + w(n, 'game', 'games'));
  rx(/^Jouer pendant (\d+) jours différents$/, (m, n) => 'Play on ' + n + ' different days');
  rx(/^Jouer (\d+) jours de suite$/, (m, n) => 'Play ' + n + ' days in a row');
  rx(/^Finir (\d+) parties en une journée$/, (m, n) => 'Finish ' + n + ' games in one day');
  rx(/^Jouer pendant (\d+) mois différents$/, (m, n) => 'Play in ' + n + ' different months');
  rx(/^Jouer (\d+) minutes en tout$/, (m, n) => 'Play ' + n + ' minutes in total');
  rx(/^Quitter (\d+) parties? en cours$/, (m, n) => 'Quit ' + w(n, 'game', 'games') + ' in progress');
  rx(/^Finir (\d+) parties? à 6 joueurs$/, (m, n) => 'Finish ' + w(n, '6-player game', '6-player games'));
  rx(/^Gagner (\d+) fois en moins de 4 minutes$/, (m, n) => 'Win in under 4 minutes: ' + w(n, 'time', 'times'));
  rx(/^Finir (\d+) parties? de plus de 12 minutes$/, (m, n) => 'Finish ' + w(n, 'game', 'games') + ' longer than 12 minutes');
  rx(/^Gagner (\d+) fois alors que les autres ont 1 trio ou moins$/, (m, n) => 'Win while others have 1 trio or less: ' + w(n, 'time', 'times'));
  rx(/^Finir (\d+) parties? entre minuit et 5 h$/, (m, n) => 'Finish ' + w(n, 'game', 'games') + ' between midnight and 5 am');
  rx(/^Réussir (\d+) trios? de (\d+)$/, (m, n, k) => 'Make ' + w(n, 'trio', 'trios') + ' of ' + k);
  rx(/^Réussir (\d+) trios?$/, (m, n) => 'Make ' + w(n, 'trio', 'trios'));
  rx(/^Gagner avec un trio de 7 : (\d+) fois$/, (m, n) => 'Win with a trio of 7: ' + w(n, 'time', 'times'));
  rx(/^Gagner (\d+) fois avec un trio de 7$/, (m, n) => 'Win ' + w(n, 'time', 'times') + ' with a trio of 7');
  rx(/^Retourner (\d+) cartes?$/, (m, n) => 'Flip ' + w(n, 'card', 'cards'));
  rx(/^Rater (\d+) fois \(ça arrive\)$/, (m, n) => 'Miss ' + w(n, 'time', 'times') + ' (it happens)');
  rx(/^Gagner (\d+) fois sans aucun raté$/, (m, n) => 'Win without a miss: ' + w(n, 'time', 'times'));
  rx(/^Perdre (\d+) fois avec 2 trios$/, (m, n) => 'Lose with 2 trios: ' + w(n, 'time', 'times'));
  rx(/^Inviter des amis (\d+) fois$/, (m, n) => 'Invite friends ' + w(n, 'time', 'times'));
  rx(/^Te reconnecter (\d+) fois après une coupure$/, (m, n) => 'Reconnect after a drop: ' + w(n, 'time', 'times'));
  rx(/^Envoyer (\d+) messages? dans le chat$/, (m, n) => 'Send ' + w(n, 'chat message', 'chat messages'));
  rx(/^Jouer avec (\d+) thèmes différents$/, (m, n) => 'Play with ' + n + ' different themes');
  rx(/^Gagner sur (\d+) thèmes différents$/, (m, n) => 'Win on ' + n + ' different themes');
  rx(/^Changer de personnage (\d+) fois$/, (m, n) => 'Change character ' + w(n, 'time', 'times'));
  rx(/^Ouvrir les règles en images (\d+) fois$/, (m, n) => 'Open the picture rules ' + w(n, 'time', 'times'));
  rx(/^Changer (\d+) réglages$/, (m, n) => 'Change ' + n + ' settings');
  rx(/^Gagner (\d+) fois après avoir eu 2 trios de retard$/, (m, n) => 'Win after being 2 trios behind: ' + w(n, 'time', 'times'));
  rx(/^Faire le premier trio de la partie (\d+) fois$/, (m, n) => 'Make the first trio of the game: ' + w(n, 'time', 'times'));
  rx(/^Faire deux trios à la suite (\d+) fois$/, (m, n) => 'Make two trios in a row: ' + w(n, 'time', 'times'));
  rx(/^Faire (\d+) trios? avec seulement des cartes du centre$/, (m, n) => 'Make ' + w(n, 'trio', 'trios') + ' using only middle cards');
  rx(/^Faire (\d+) trios? avec 2 cartes de ta main$/, (m, n) => 'Make ' + w(n, 'trio', 'trios') + ' with 2 cards from your hand');
  rx(/^Faire (\d+) trios? avec 3 cartes prises dans les mains$/, (m, n) => 'Make ' + w(n, 'trio', 'trios') + ' with 3 cards taken from hands');
  rx(/^Faire (\d+) trios? avec des cartes de 3 endroits différents$/, (m, n) => 'Make ' + w(n, 'trio', 'trios') + ' with cards from 3 different places');
  rx(/^Gagner (\d+) fois avec 2 ratés ou moins$/, (m, n) => 'Win with 2 misses or fewer: ' + w(n, 'time', 'times'));
  rx(/^Réussir (\d+) défis? du jour$/, (m, n) => 'Complete ' + w(n, 'daily challenge', 'daily challenges'));
  rx(/^Réussir les 3 défis du jour (\d+) fois$/, (m, n) => 'Complete all 3 daily challenges: ' + w(n, 'time', 'times'));
  rx(/^Réussir (\d+) défis? de la semaine$/, (m, n) => 'Complete ' + w(n, 'weekly challenge', 'weekly challenges'));
  rx(/^Atteindre le niveau (\d+)$/, (m, n) => 'Reach level ' + n);
  rx(/^Débloquer (\d+) personnages? secrets?$/, (m, n) => 'Unlock ' + w(n, 'secret character', 'secret characters'));
  rx(/^Débloquer (\d+) trophées$/, (m, n) => 'Unlock ' + n + ' trophies');
  rx(/^(\d+) trophées( coupe| or)?$/, (m, n, k) => n + (k === ' or' ? ' gold' : k ? ' cup' : '') + ' trophies');
  rx(/^(.+) \((\d+ \/ \d+)\)$/, (m, a, b) => t(a) + ' (' + b + ')');
  rx(/^(Gagner|Réussir|Battre|Atteindre)(.+?) · (\d+ \/ \d+)$/, (m, a, b, c) => t(a + b) + ' · ' + c);
  /* salon et partie */
  rx(/^En attente de l'hôte… \((\d)\/6\)$/, (m, n) => 'Waiting for the host… (' + n + '/6)');
  rx(/^👥 Équipes prêtes \((\d)\/6\)$/, (m, n) => '👥 Teams ready (' + n + '/6)');
  rx(/^Équipes : 4 ou 6 joueurs, 2 par équipe \((\d)\/6\) — touche une équipe pour changer$/, (m, n) => 'Teams: 4 or 6 players, 2 per team (' + n + '/6) — tap a team to change');
  rx(/^Il faut au moins 3 joueurs \((\d)\/6\)$/, (m, n) => 'At least 3 players needed (' + n + '/6)');
  rx(/^(\d)\/6 joueurs$/, (m, n) => n + '/6 players');
  rx(/^⏱ (\d+) s pour jouer$/, (m, n) => '⏱ ' + n + ' s to play');
  rx(/^(\d+) cartes?$/, (m, n) => w(n, 'card', 'cards'));
  rx(/^(\d+) trios? · (\d+) cartes?$/, (m, a, b) => w(a, 'trio', 'trios') + ' · ' + w(b, 'card', 'cards'));
  rx(/^(\d+) trios?$/, (m, a) => w(a, 'trio', 'trios'));
  rx(/^· (\d+) cartes?$/, (m, n) => '· ' + w(n, 'card', 'cards'));
  rx(/^(?:À toi !|À toi) Carte (\d) \/ 3$/, (m, n) => 'Your turn! Card ' + n + ' / 3');
  rx(/^À toi ! Carte (\d) \/ 3$/, (m, n) => 'Your turn! Card ' + n + ' / 3');
  rx(/^Au tour de (.+?)(…?)$/, (m, a, e) => a + "'s turn" + e);
  rx(/^(.+) joue(…?)$/, (m, a, e) => a + ' is playing' + e);
  rx(/^(?:Tu fais|You made) un trio de (\d+)( !)?$/, (m, n, e) => 'You made a trio of ' + n + (e ? '!' : ''));
  rx(/^(?:fait|made) un trio de (\d+)( !)?$/, (m, n, e) => 'made a trio of ' + n + (e ? '!' : ''));
  rx(/^un trio de (\d+)( !)?$/, (m, n, e) => 'a trio of ' + n + (e ? '!' : ''));
  rx(/^Tu fais un trio de (\d+)( !)?$/, (m, n, e) => 'You made a trio of ' + n + (e ? '!' : ''));
  rx(/^(.+) fait un trio de (\d+)( !)?$/, (m, a, n, e) => t(a) + ' made a trio of ' + n + (e ? '!' : ''));
  rx(/^🏆 TRIO N°(\d) \/ (\d)$/, (m, n, t) => '🏆 TRIO #' + n + ' / ' + t);
  rx(/^⭐ TRIO DE 7 = VICTOIRE ! ⭐$/, () => '⭐ TRIO OF 7 = VICTORY! ⭐');
  rx(/^(Ta main|Main de (.+?)) · la plus (petite|grande)$/, (m, a, b, s) => (b ? (b === 'toi' ? 'Your hand' : b + "'s hand") : 'Your hand') + ' · ' + (s === 'petite' ? 'lowest' : 'highest'));
  rx(/^Main de (.+)$/, (m, a) => (a === 'toi' ? 'Your hand' : a + "'s hand"));
  rx(/^Bravo, ton équipe (\S+) a gagné !$/, (m, e) => 'Well done, your team ' + e + ' won!');
  rx(/^L'équipe (\S+) (\S+) remporte la partie$/, (m, e, n) => 'Team ' + e + ' ' + t(n) + ' wins the game');
  rx(/^(.+) remporte la partie$/, (m, a) => a + ' wins the game');
  [['Œil de lynx', 'Eagle eye'], ["Tête en l'air", 'Scatterbrain'], ['Fouineur', 'Snooper'], ['Ouvre ton coffre', 'Open your chest']].forEach((x) => rx(new RegExp('^' + x[0] + '$'), () => x[1]));
  rx(/^(\d+) ratés?$/, (m, n) => w(n, 'miss', 'misses'));
  rx(/^(\d+) cartes? retournées?$/, (m, n) => w(n, 'card', 'cards') + ' flipped');
  rx(/^\+(\d+) jetons?$/, (m, n) => '+' + w(n, 'token', 'tokens'));
  rx(/^([+−])(\d+) points de niveau$/, (m, a, n) => a + n + ' level points');
  rx(/^Voir plus$/, () => 'Show more'); rx(/^🌐 Créer une partie$/, () => '🌐 Create a game'); rx(/^🎮 Créer une partie$/, () => '🎮 Create a game');
  rx(/^⏱ Partie de (\d+) min (\d+) s · (\d) joueurs$/, (m, a, b, n) => '⏱ Game: ' + a + ' min ' + b + ' s · ' + n + ' players');
  rx(/^Trophée : ?(.*)$/, (m, a) => 'Trophy: ' + t(a));
  rx(/^(🥉|🥈|🥇|🏆) Trophée :$/, (m, a) => a + ' Trophy:');
  rx(/^🏅 \+(\d+) autres trophées \(menu 🏅\)$/, (m, n) => '🏅 +' + n + ' more trophies (🏅 menu)');
  rx(/^(🥉|🥈|🥇|🏆) (Bronze|Argent|Or|Coupe) · (.+)$/, (m, i, a, b) => i + ' ' + t(a) + ' · ' + t(b));
  rx(/^(Bronze|Argent|Or|Coupe) · (\d+)$/, (m, a, n) => t(a) + ' · ' + n);
  rx(/^(.+) a perdu la connexion…?$/, (m, a) => a + ' lost connection…');
  rx(/^a perdu la connexion$/, () => 'lost connection');
  rx(/^(.+) a quitté$/, (m, a) => a + ' left');
  rx(/^Rejoins ma partie de Tripote Party ! Code : (.*)$/, (m, a) => 'Join my Tripote Party game! Code: ' + a);
  rx(/^✅ Profil trouvé :$/, () => '✅ Profile found:');
  rx(/^· (\d+) trophées$/, (m, n) => '· ' + n + ' trophies');
  rx(/^Choisis jusqu'à 3 trophées \((\d) \/ 3\)\.$/, (m, n) => 'Choose up to 3 trophies (' + n + ' / 3).');
  rx(/^(.+) · (\d+) cartes?$/, (m, a, n) => a + ' · ' + w(n, 'card', 'cards'));
  rx(/^🏅 (\d+) trophées? débloqués? !$/, (m, n) => '🏅 ' + w(n, 'trophy', 'trophies') + ' unlocked!');
  /* « icône + texte » : on traduit le texte */
  rx(/^((?:\p{Extended_Pictographic}|\p{Emoji_Component}|[✅❌🔒])+)\s+(.+)$/u, (m, i, a) => { const r = t(a); return r === a ? m : i + ' ' + r; });

  function t(s) {
    if (lang !== 'en' || !s) return s;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(String(s)); const core = m[2].replace(/’/g, "'").replace(/\s+/g, ' ');
    if (!core) return s;
    if (core in D) return m[1] + D[core] + m[3];
    for (const [r, f] of P) { if (r.test(core)) { const out = core.replace(r, f); if (out !== core) return m[1] + out + m[3]; } }
    return s;
  }
  let lang = 'fr', obs = null;
  const ATTR = ['placeholder', 'title', 'aria-label'];
  const skip = (el) => !el || !!el.closest('[translate="no"],script,style,textarea');
  function text(n) {
    if (n.__en !== undefined && n.nodeValue === n.__en) { if (lang !== 'en') { n.nodeValue = n.__fr; n.__en = undefined; } return; }
    if (lang !== 'en' || skip(n.parentElement)) return;
    const o = n.nodeValue, r = t(o); if (r !== o) { n.__fr = o; n.__en = r; n.nodeValue = r; }
  }
  function attrs(el) {
    if (!el.getAttribute || el.closest('[translate="no"]')) return;
    ATTR.forEach((a) => {
      const v = el.getAttribute(a); if (v === null) return;
      const k = el.__a || (el.__a = {});
      if (k[a] && v === k[a][1]) { if (lang !== 'en') { el.setAttribute(a, k[a][0]); delete k[a]; } return; }
      if (lang !== 'en') return;
      const r = t(v); if (r !== v) { k[a] = [v, r]; el.setAttribute(a, r); }
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { text(root); return; }
    if (root.nodeType !== 1) return;
    const tw = document.createTreeWalker(root, 5);
    let n = root; while (n) { if (n.nodeType === 3) text(n); else attrs(n); n = tw.nextNode(); }
  }
  const OPT = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR };
  function set(l) {
    l = l === 'en' ? 'en' : 'fr';
    if (l === lang) return;
    lang = l; document.documentElement.lang = l;
    const go = () => {
      walk(document.body);
      if (lang === 'en' && !obs) { obs = new MutationObserver((list) => list.forEach((m) => { if (m.type === 'childList') m.addedNodes.forEach(walk); else if (m.type === 'characterData') text(m.target); else attrs(m.target); })); obs.observe(document.body, OPT); }
      if (lang !== 'en' && obs) { obs.disconnect(); obs = null; }
    };
    if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  }
  window.TPI18n = { set, t, get lang() { return lang; } };
})();
