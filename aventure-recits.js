/* Mode Aventure : l'histoire racontée tout au long du chemin.
   Chaque épreuve et chaque quête a une scène avant (première tentative) et une scène après (première victoire). */
(function () {
  const A = window.TPADV, { S } = A.kit;
  const sc = (title, lines) => S('scene', title, lines);
  const fun = (title, lines) => S('funny', title, lines);
  const talk = (title, lines) => S('talk', title, lines);
  /* id de l'étape : [scène avant, scène après] */
  const R = {
    /* ===== Chapitre 1 : La Côte des Brisants ===== */
    t1: [talk('Pourquoi les cartes ?', [
      ['@', 'dawn', 10],
      ['vag', 'Des cartes ? Je me réveille à moitié noyé, et tu veux jouer ?'],
      ['dart', 'Jouer ! Malheureux. Ici, on ne joue pas seulement : on jure, on tranche, on répare.'],
      ['pip', 'Quand deux villages se disputent un puits, ils s\'assoient à table. Les cartes décident.'],
      ['dart', 'Trois cartes pareilles : un trio. Un trio bien joué, et la rive t\'écoute.'],
      ['vag', 'Et si je perds ?'], ['pip', 'Tu recommences. Ça, au moins, personne ne l\'a encore volé.']
    ]), sc('Les doigts qui savent', [
      ['@', 'day', 8],
      ['pip', 'Tu as vu sa main ? Il a trouvé les cartes sans hésiter.', 'flash'],
      ['dart', 'La chance du naufragé.'],
      ['pip', 'La chance ne retourne pas la bonne carte trois fois.'],
      ['vag', 'Je n\'ai pas réfléchi. C\'est venu tout seul.'],
      ['dart', 'Alors viens au village. Les anciens voudront voir ton pendentif.']
    ])],
    t2: [sc('Ce que la mer efface', [
      ['@', 'wreck', 14],
      ['nar', 'Au village, les filets pendent, vides. Les gens comptent leurs poissons deux fois.'],
      ['pip', 'La Cendre-Noire ne salit pas que le sable. Elle entre dans les têtes.'],
      ['dart', 'Une fièvre froide. On soupçonne son voisin, on garde tout, on ne partage plus rien.'],
      ['vag', 'Et personne ne peut l\'arrêter ?'],
      ['pip', 'Les Pierres d\'Équilibre le faisaient. Montre-nous que ta mémoire marche encore, au moins pour les cartes.']
    ]), sc('Le Serment des Trois', [
      ['@', 'stone', 4],
      ['nar', 'Les cartes retrouvées dessinent un cercle sur le sable. Trois traits en partent.'],
      ['dart', 'Le Serment des Trois. Tout enfant le connaît.'],
      ['pip', 'La Mémoire, pour ne pas refaire les mêmes bêtises.'],
      ['dart', 'L\'Audace, pour oser retourner l\'inconnu. Avec panache.'],
      ['pip', 'Et la Mesure, pour savoir s\'arrêter. Dart a sauté cette leçon.'],
      ['vag', 'Pourquoi ces mots me serrent-ils la gorge ?', 'flash']
    ])],
    t3: [talk('Vingt pierres', [
      ['@', 'day', 6],
      ['vag', 'Cette Pierre de Sable que la carte a dessinée… c\'est quoi exactement ?'],
      ['pip', 'Une des vingt. Une par région. Elles tiennent l\'Entre-Rives en équilibre.'],
      ['dart', 'Depuis qu\'elles s\'éteignent, les terres se ternissent. Et mon chapeau aussi.'],
      ['vag', 'Pourquoi s\'éteignent-elles ?'],
      ['pip', 'Personne ne sait. La Cendre est arrivée avec la marée, un matin.'],
      ['dart', 'Assez causé. Une partie en règle, et nous verrons si tu mérites la route.']
    ]), sc('En route', [
      ['@', 'dawn', 6],
      ['dart', 'Soit. Je t\'accorde mon épée, mon génie et ma compagnie.'],
      ['pip', 'Il dit ça parce qu\'il s\'ennuyait.'],
      ['dart', 'Je dis ça parce qu\'une quête sans mousquetaire n\'est qu\'une promenade.'],
      ['nar', 'La carte vierge tiédit. Une flèche pâle pointe vers les rochers du nord.', 'flash'],
      ['vag', 'C\'est par là.'], ['pip', 'Par là, ça sent mauvais. Donc c\'est sûrement par là.']
    ])],
    q1: [talk('Zébulon a un problème', [
      ['@', 'day', 2],
      ['zeb', 'Zébulon, colporteur ! Marchand de tout, propriétaire de presque rien.'],
      ['zeb', 'Les sœurs Bigorneau bloquent le sentier. Elles réclament la moitié de ma charrette.'],
      ['bigo1', 'La grosse moitié !'], ['bigo2', 'La mienne !'], ['bigo1', 'La NÔTRE, tête de moule.'],
      ['zeb', 'Jouez avec moi, et je vous paie. En pièces, ou en renseignements.']
    ]), fun('La charrette passe', [
      ['@', 'day', 0],
      ['bigo2', 'C\'est ta faute !'], ['bigo1', 'Ma faute ? Tu as retourné trois fois la même carte !'],
      ['nar', 'Les deux sœurs s\'éloignent en se lançant des algues.', 'shake'],
      ['zeb', 'Marché tenu. Renseignement gratuit : la mer rejette des objets qui ne sont pas d\'ici.'],
      ['pip', 'Gratuit ?'], ['zeb', 'Le premier. Le deuxième est très cher.']
    ])],
    t4: [sc('Le mousse qui n\'ose plus', [
      ['@', 'wreck', 8],
      ['nilo', 'Je… je m\'appelle Nilo. Mon bateau est là. Enfin, ce qu\'il en reste.'],
      ['nilo', 'La nuit de la marée noire, une voile est passée. Sans un bruit. Après, tout a craqué.'],
      ['vag', 'Quelle voile ?'], ['nilo', 'Je n\'ai pas regardé longtemps. Elle était violette.'],
      ['pip', 'Viens jouer. Ça réchauffe les pattes.'], ['nilo', 'Un seul trio, alors. Pas plus. J\'ai peur de me tromper.']
    ]), talk('La voile violette', [
      ['@', 'sea', 6],
      ['nilo', 'Vous jouez sans trembler. Je crois que je peux reprendre la mer.'],
      ['nilo', 'Tenez : j\'ai noté où la voile est partie. Vers la Fosse des Courants.'],
      ['dart', 'Personne ne va dans la Fosse.'], ['nilo', 'Elle, si.'],
      ['vag', 'Gardons ça en tête. D\'abord la Pierre.']
    ])],
    q2: [talk('La page envolée', [
      ['@', 'day', 4],
      ['pip', 'Ton vieux journal perd ses pages. Le vent vient d\'en emporter une.'],
      ['vag', 'Quel journal ?'],
      ['pip', 'Celui qui était attaché à ta ceinture. Il est écrit de ta main. Enfin, on dirait.'],
      ['vag', 'Alors je veux savoir ce que j\'ai écrit.']
    ]), sc('Une écriture connue', [
      ['@', 'dawn', 6],
      ['nar', 'La page est trempée. Une seule ligne reste lisible.'],
      ['vag', '« Si tu lis ceci sans te souvenir, ne cherche pas à tout reprendre d\'un coup. »', 'flash'],
      ['dart', 'Un conseil de Mesure. D\'un inconnu très sage.'],
      ['pip', 'D\'un inconnu qui écrit comme lui.']
    ])],
    t5: [sc('Le feu de la cabane', [
      ['@', 'night', 8],
      ['nar', 'La nuit tombe. À la cabane des pêcheurs, quatre chaises attendent autour d\'une caisse.'],
      ['nilo', 'Les anciens disent qu\'à quatre, on voit qui triche et qui partage.'],
      ['dart', 'Je partage volontiers. Surtout la victoire des autres.'],
      ['pip', 'Méfie-toi : les grains noirs brûlent certaines cartes. Elles se cachent plus vite.'],
      ['vag', 'Alors regardons mieux.']
    ]), sc('Le clou venu d\'ailleurs', [
      ['@', 'wreck', 10],
      ['nar', 'En ramassant les cartes, Pip se pique à un clou planté dans une planche échouée.'],
      ['pip', 'Aïe ! Il brille. Après la mer, après le sel… pas une tache de rouille.'],
      ['zeb', 'J\'ai vu bien des métaux. Celui-là, aucun forgeron de l\'Entre-Rives ne le fait.', 'flash'],
      ['vag', 'Donc quelqu\'un vient d\'au-delà de la mer.'],
      ['dart', 'Ou un forgeron très original. Restons optimistes.']
    ])],
    t6: [sc('Des traces dans la nuit', [
      ['@', 'night', 16],
      ['nar', 'Au matin du troisième soir, des traces noires font le tour du campement.'],
      ['pip', 'Quelqu\'un nous observe. Les traces viennent des rochers et y retournent.'],
      ['dart', 'Parfait. Je propose de dormir ailleurs. Très ailleurs.'],
      ['vag', 'Dart, tu trembles.'], ['dart', 'C\'est le froid. Un froid héroïque.'],
      ['pip', 'Suivons-les. Retiens bien l\'emplacement de chaque carte.']
    ]), talk('Ce que Dart ne dit pas', [
      ['@', 'night', 8],
      ['vag', 'Tu as déjà vu ces traces.'],
      ['dart', '… Une fois. La première nuit de la Cendre.'],
      ['dart', 'Une chose d\'écume s\'est levée. On m\'attendait à table. J\'avais une dignité à sauver.'],
      ['pip', 'Il a couru.'], ['dart', 'J\'ai reculé avec une grande vitesse.'],
      ['vag', 'Cette fois, tu ne seras pas seul.']
    ])],
    q3: [sc('Le tournoi des pêcheurs', [
      ['@', 'port', 6],
      ['nar', 'Sur le ponton, on a dressé une table, un trophée en coquillage et trois tonneaux de cidre.'],
      ['zeb', 'Avant la Cendre, ce tournoi réunissait toute la côte. Aujourd\'hui, ils sont quatre.'],
      ['bigo1', 'Quatre et demie !'], ['nilo', 'Si quelqu\'un gagne avec le sourire, les autres reviendront peut-être.']
    ]), sc('La côte se rassemble', [
      ['@', 'port', 0],
      ['nar', 'À la fin de la partie, des volets s\'ouvrent. On apporte du pain, puis une deuxième table.', 'flash'],
      ['nilo', 'Regardez. Ils partagent.'],
      ['dart', 'Ma présence fait des miracles.'], ['pip', 'La partie a fait le miracle. Toi, tu as mangé le pain.']
    ])],
    t7: [sc('La mer devient noire', [
      ['@', 'tide', 26],
      ['nar', 'Le ciel se ferme. La marée monte à contretemps, chargée de grains noirs.'],
      ['pip', 'Elle sait que nous cherchons la Pierre.'],
      ['dart', 'Qui, « elle » ?'], ['nilo', 'Écume Noire. La gardienne de la côte. Avant, elle protégeait les barques.'],
      ['nilo', 'La Cendre lui a soufflé que tout lui appartenait.'],
      ['vag', 'Trois épreuves pour arriver jusqu\'à elle. Allons-y.', 'shake']
    ]), sc('Au pied des rochers', [
      ['@', 'tide', 14],
      ['nar', 'Les rochers du nord s\'écartent. Une lueur couleur d\'aube bat sous l\'eau.', 'flash'],
      ['pip', 'La Pierre de Sable. Elle est là-dessous.'],
      ['dart', 'Et la dame aussi, je suppose.'],
      ['vag', 'On y va ensemble ou on n\'y va pas.'],
      ['dart', '… Ensemble. Mais je choisis la chaise près de la sortie.']
    ])],

    /* ===== Chapitre 2 : La Fosse des Courants ===== */
    b1: [talk('Les règles du quai', [
      ['@', 'sea', 8],
      ['houla', 'Au-dessus de la Fosse, les petits trios coulent. Seuls les grands remontent.'],
      ['pip', 'Les cartes de dix, onze et douze ?'],
      ['houla', 'Les Cimes. Qui les trouve gagne le passage.'],
      ['dart', 'Viser haut. Enfin une règle à ma taille.']
    ]), sc('Passage accordé', [
      ['@', 'sea', 6],
      ['houla', 'Tu as cherché le douze avant même de l\'avoir vu.'],
      ['vag', 'La carte était tiède.', 'flash'],
      ['houla', '… Mange un peu. La route descend.'],
      ['pip', 'Elle sait quelque chose. Ses moustaches ont frémi.'],
      ['dart', 'Elle n\'a pas de moustaches.'], ['pip', 'Elles ont frémi quand même.']
    ])],
    b2: [sc('Les petits fonds', [
      ['@', 'deep', 6],
      ['houla', 'Plus bas, c\'est l\'inverse. Les courants n\'écoutent que les petites cartes.'],
      ['vag', 'Un, deux, trois.'],
      ['houla', 'Les Fonds. L\'orgueil y fait couler plus de barques que les récifs.'],
      ['dart', 'Un mousquetaire peut être petit. Occasionnellement.']
    ]), sc('Les voix de l\'eau', [
      ['@', 'deep', 10],
      ['nar', 'Quand le dernier petit trio se pose, des murmures montent de la Fosse.'],
      ['passeur', '… Il revient…', 'shake'],
      ['pip', 'Quelqu\'un a parlé !'],
      ['houla', 'N\'écoutez pas. Ramez.'],
      ['vag', 'Il disait « il revient ». De qui parle-t-il ?'], ['houla', 'Ramez.']
    ])],
    b3: [sc('La barre du hasard', [
      ['@', 'gulf', 14],
      ['nar', 'Les courants tournent autour de la barque. Chaque coup de rame peut gagner ou tout perdre.'],
      ['houla', 'Ici, on apprend la Mesure. Prends, puis choisis : sécuriser, ou tenter encore.'],
      ['dart', 'Tenter encore. Toujours.'],
      ['houla', 'C\'est pour ça que ta famille ne navigue pas.'],
      ['vag', 'Je saurai quand m\'arrêter.']
    ]), talk('Savoir s\'arrêter', [
      ['@', 'sea', 6],
      ['houla', 'Tu t\'arrêtes au bon moment. On ne l\'apprend pas en un jour.'],
      ['vag', 'Ou on l\'apprend en se trompant très fort.'],
      ['houla', 'Oui. Très fort.'],
      ['pip', 'Vous le regardez comme si vous l\'aviez déjà vu.'],
      ['houla', 'La soupe refroidit.']
    ])],
    bq1: [talk('La barque de la passeuse', [
      ['@', 'sea', 4],
      ['bigo1', 'Cette barque est à nous !'], ['bigo2', 'Depuis qu\'on l\'a vue !'],
      ['houla', 'Quarante ans que je la répare, et elles l\'ont « vue ».'],
      ['houla', 'Jouez avec moi. À deux, on les renvoie à leurs bigorneaux.']
    ]), sc('Le coffre sous le banc', [
      ['@', 'sea', 6],
      ['nar', 'Mère Houla soulève une planche. Dessous dort un petit coffre à pendentif.'],
      ['houla', 'Quelqu\'un me l\'a confié, il y a longtemps. « Rends-le-moi quand je ne saurai plus mon nom. »', 'flash'],
      ['nar', 'Le coffre est vide.'],
      ['vag', 'Quelqu\'un l\'a ouvert ?'], ['houla', 'Ou il n\'a jamais rien contenu. Il aimait les gestes théâtraux.']
    ])],
    b4: [sc('L\'épave étrangère', [
      ['@', 'hold', 8],
      ['nar', 'Une grande coque repose sur le flanc. Son bois est noir, ses clous ne rouillent pas.'],
      ['pip', 'Le même métal que sur la plage !'],
      ['dart', 'Après toi, éclaireur. Je garde la sortie avec beaucoup de courage.'],
      ['vag', 'Les cartes sont éparpillées dans la cale. Retrouvons-les de mémoire.']
    ]), sc('Le pavillon violet', [
      ['@', 'deep', 6],
      ['nar', 'Sous la dernière carte, un pavillon se déplie : violet, cerclé d\'un anneau pâle.', 'flash'],
      ['houla', 'Aucun port de l\'Entre-Rives ne hisse ces couleurs.'],
      ['pip', 'Nilo avait vu une voile violette.'],
      ['dart', 'Donc des étrangers. Avec du goût, hélas.'],
      ['vag', 'Ils cherchaient la Pierre avant nous.']
    ])],
    bq2: [talk('La pêche au douze', [
      ['@', 'day', 4],
      ['nilo', 'On raconte qu\'un poisson-lanterne garde les douze de la Fosse.'],
      ['nilo', 'Seul le trio de douze le fait remonter.'],
      ['dart', 'Je pêche comme je combats : avec élégance et sans appât.'],
      ['pip', 'Donc sans poisson.']
    ]), fun('La grosse prise', [
      ['@', 'sea', 0],
      ['nar', 'La ligne se tend. Dart tire, tire encore, et remonte… son propre ancien chapeau.', 'shake'],
      ['dart', 'Il m\'est revenu ! La loyauté existe.'],
      ['pip', 'Il y a un poisson dedans.'], ['dart', 'La loyauté a un locataire.']
    ])],
    b5: [sc('Le maître d\'Audace', [
      ['@', 'tavern', 6],
      ['brasse', 'Capitaine Brasse. On me dit que vous cherchez la Pierre des Abysses.'],
      ['brasse', 'On ne descend pas sans oser. Montrez-moi votre Audace à ma table.'],
      ['dart', 'Mon audace est célèbre dans trois flaques.'],
      ['vag', 'Distribuez.']
    ]), talk('Le prix de l\'Audace', [
      ['@', 'tavern', 4],
      ['brasse', 'Bien joué. L\'Audace sans Mémoire, c\'est un plongeon les yeux fermés.'],
      ['brasse', 'J\'ai connu un joueur qui osait tout. Il a gagné tout ce qu\'on pouvait gagner.'],
      ['vag', 'Et ensuite ?'], ['brasse', 'Ensuite, il a osé une fois de trop.', 'flash'],
      ['pip', 'Il s\'appelait comment ?'], ['brasse', 'Il ne s\'en souvient sans doute plus.']
    ])],
    bq3: [fun('Les paris des matelots', [
      ['@', 'port', 0],
      ['nilo', 'Les matelots parient leurs bottes. J\'ai déjà perdu la gauche.'],
      ['dart', 'Reprenons-la. Au nom de la symétrie !'],
      ['nar', 'Dart pose son chapeau sur la table avec un air immense.'],
      ['pip', 'Tu mises un chapeau avec un poisson dedans ?']
    ]), talk('Une rumeur de quai', [
      ['@', 'port', 4],
      ['nilo', 'J\'ai récupéré ma botte. Et une rumeur.'],
      ['nilo', 'Des pillards aux voiles noires paient cher pour tout ce qui brille.'],
      ['vag', 'Paient avec quoi ?'], ['nilo', 'Avec de l\'or qui devient gris.']
    ])],
    b6: [sc('Le courant contraire', [
      ['@', 'gulf', 18],
      ['nar', 'Le courant s\'inverse. La barque recule, les cartes glissent sur le banc.', 'shake'],
      ['houla', 'La Fosse nous repousse. Elle teste la patience.'],
      ['dart', 'J\'en ai énormément. Quand est-ce que ça s\'arrête ?'],
      ['vag', 'Quand nous cesserons de forcer.']
    ]), sc('La porte des profondeurs', [
      ['@', 'deep', 8],
      ['nar', 'L\'eau s\'ouvre comme un rideau. Un escalier de pierre descend vers le fond.', 'flash'],
      ['houla', 'Je m\'arrête ici. La dernière fois, je n\'ai ramené qu\'un passager.'],
      ['vag', 'Il en manquait un ?'],
      ['houla', 'Il manquait un nom. Va, petit.']
    ])],
    b7: [sc('La grande descente', [
      ['@', 'deep', 12],
      ['pip', 'Je respire. Pourquoi je respire sous l\'eau ?'],
      ['brasse', 'La Pierre est proche : elle garde l\'air autour d\'elle.'],
      ['nar', 'Trois salles se suivent, chacune avec sa table : les Cimes, les Fonds, puis le hasard.'],
      ['dart', 'Un genre à chaque porte. Ce Passeur aime la variété.'],
      ['vag', 'Il me teste. Comme quelqu\'un qui me connaît.']
    ]), sc('La lanterne verte', [
      ['@', 'deep', 6],
      ['nar', 'La dernière porte cède. Tout en bas, une lanterne verte attend, immobile.', 'flash'],
      ['pip', 'Dart, tu es resté devant.'],
      ['dart', 'Je suis resté devant ? Tiens. C\'est exact. N\'en parlons pas, ça pourrait partir.'],
      ['vag', 'La lumière nous a vus.']
    ])],

    /* ===== Chapitre 3 : L'Archipel des Voiles Noires ===== */
    c1: [talk('Les frères Latch', [
      ['@', 'port', 8],
      ['latch1', 'Les nouveaux ! Pour passer le ponton, il faut jouer.'],
      ['latch2', 'Et mentir. Sinon on s\'ennuie.'],
      ['brasse', 'Observez avant de crier « menteur ». Une accusation ratée se paie cher.'],
      ['dart', 'Moi, mentir ? Jamais de ma vie. À part maintenant.']
    ]), sc('Le ponton est libre', [
      ['@', 'port', 6],
      ['latch1', 'Il m\'a démasqué.'], ['latch2', 'C\'est ton nez. Il bouge.'],
      ['latch1', 'Conseil : chez la capitaine, ne regardez pas les cartes. Regardez les gens.'],
      ['vag', 'Où est la Pierre ?'],
      ['latch2', 'Tout le monde le sait. Donc personne ne le dit.']
    ])],
    c2: [sc('L\'abordage', [
      ['@', 'fleet', 10],
      ['nar', 'Un navire à voiles noires coupe la route de la barque. Les grappins volent.', 'shake'],
      ['brasse', 'Pas de sabres ! Ici, un abordage se règle à table, équipage contre équipage.'],
      ['brasse', 'Je fais équipe avec toi. Tes trios sont les miens.'],
      ['dart', 'Et moi ?'], ['brasse', 'Toi, tu surveilles l\'ancre.']
    ]), sc('La caisse tombée', [
      ['@', 'deck', 10],
      ['nar', 'Dans la cohue, une caisse se fend sur le pont. Une poussière noire se répand.', 'flash'],
      ['pip', 'De la Cendre ! Ils la transportent !'],
      ['brasse', 'Hier, ces matelots riaient. Voyez-les compter leurs boutons.'],
      ['vag', 'Quelqu\'un la leur envoie.']
    ])],
    c3: [talk('La Pie Cendrine', [
      ['@', 'tavern', 6],
      ['pie', 'La Pie. Je sais des choses. J\'en invente aussi, au même tarif.'],
      ['pie', 'La capitaine reçoit à la grande tablée. Quatre joueurs, quatre menteurs.'],
      ['vag', 'Trois menteurs.'], ['pie', 'Ça ne durera pas, mon chou.']
    ]), talk('Une nouvelle gratuite… presque', [
      ['@', 'tavern', 4],
      ['pie', 'Vous mentez bien. Je vous fais un prix.'],
      ['pie', 'Les voiles noires ne volent pas pour elles. Un client d\'outre-mer passe commande.'],
      ['pip', 'La voile violette !'],
      ['pie', 'Tiens, le furet réfléchit. Ça, je le revendrai.']
    ])],
    cq1: [talk('Au Mât Penché', [
      ['@', 'tavern', 8],
      ['zeb', 'Mes amis ! J\'ai voulu vendre à des pirates. Ils ont gardé ma charrette.'],
      ['pie', 'Il peut la regagner. Quitte ou Cendre, à ma table.'],
      ['zeb', 'Jouez pour moi. Quand je joue, je pleure, et ça se voit.']
    ]), fun('La charrette retrouvée', [
      ['@', 'port', 0],
      ['zeb', 'Ma charrette ! Ma belle ! Il manque une roue.'],
      ['dart', 'Un détail pour un génie.'],
      ['nar', 'La charrette part toute seule vers la mer.', 'shake'],
      ['zeb', 'DEUX détails !']
    ])],
    c4: [sc('La carte au trésor', [
      ['@', 'cave', 8],
      ['brasse', 'La capitaine a découpé sa carte au trésor et caché les morceaux sous des cartes à jouer.'],
      ['pip', 'Retrouvons les trios, et la carte se recolle.'],
      ['vag', 'Il suffit de se souvenir.'],
      ['dart', 'Dit-il, sans savoir son propre nom.']
    ]), sc('La croix rouge', [
      ['@', 'cave', 12],
      ['nar', 'Les morceaux s\'assemblent. La croix rouge ne montre ni île ni grotte : elle montre un mât.', 'flash'],
      ['brasse', 'Le grand mât de son propre navire.'],
      ['dart', 'Elle dort dessous ! Quelle femme méfiante.'],
      ['vag', 'Depuis la Cendre, elle ne la quitte plus des yeux.']
    ])],
    cq2: [talk('Alliance avec la passeuse', [
      ['@', 'sea', 6],
      ['houla', 'Les Latch ont percé ma barque pour la revendre en deux fois.'],
      ['latch1', 'C\'était une offre.'], ['latch2', 'Promotionnelle.'],
      ['houla', 'Équipe-toi avec moi, petit. On va leur apprendre le prix du bois.']
    ]), talk('Ce que Houla accepte de dire', [
      ['@', 'sea', 4],
      ['houla', 'Tu mens mieux qu\'avant.'],
      ['vag', 'Avant quoi ?'],
      ['houla', 'Avant, tu ne mentais jamais. Tu n\'en avais pas besoin : tu gagnais.'],
      ['nar', 'Elle reprend ses rames et ne dit plus rien.', 'flash']
    ])],
    c5: [sc('Équipage contre équipage', [
      ['@', 'deck', 8],
      ['latch1', 'La capitaine paie en pièces neuves à qui vous arrête.'],
      ['latch2', 'Rien de personnel. Enfin, si : l\'argent.'],
      ['brasse', 'En équipe, un bon mensonge protège un ami. Ouvrez l\'œil.'],
      ['dart', 'Brasse, je vous prête mon génie. Rendez-le propre.']
    ]), sc('L\'or gris', [
      ['@', 'hold', 8],
      ['latch1', 'Nos pièces… elles étaient jaunes ce matin.'],
      ['nar', 'Dans leurs mains, l\'or est devenu gris et froid.', 'flash'],
      ['pip', 'C\'est payé en Cendre.'],
      ['latch2', 'On a travaillé pour rien ?'],
      ['vag', 'Pire. Vous avez livré ce qui vous rend avides.']
    ])],
    cq3: [talk('Le dernier doublon', [
      ['@', 'port', 4],
      ['pie', 'Un doublon d\'avant la Cendre. Le seul encore jaune de tout l\'archipel.'],
      ['pie', 'Un trio, un seul, et il change de poche.'],
      ['pip', 'Qu\'est-ce qu\'on fera d\'une pièce ?'], ['pie', 'Rien. C\'est ça, le luxe.']
    ]), sc('Face ancienne', [
      ['@', 'tavern', 4],
      ['nar', 'Sur le doublon sont frappées trois mains qui se serrent.'],
      ['brasse', 'Les Trois : Mémoire, Audace, Mesure. Du temps où elles s\'accordaient.', 'flash'],
      ['vag', 'La troisième main est rayée.'],
      ['brasse', 'Oui. Quelqu\'un tenait beaucoup à ce qu\'on l\'oublie.']
    ])],
    c6: [sc('Sur le navire amiral', [
      ['@', 'deck', 16],
      ['nar', 'De nuit, la barque accoste le navire de Roxane. Le grand mât luit faiblement.'],
      ['roxane', 'Qui marche sur mon pont ? Matelots ! À table, et qu\'on les plume.', 'shake'],
      ['pip', 'Les cartes sont cendrées. Elles se retournent vite.'],
      ['vag', 'Gardons la tête froide. Pas le cœur.']
    ]), sc('La peur de Roxane', [
      ['@', 'deck', 8],
      ['latch1', 'Capitaine, ils ont gagné.'],
      ['roxane', 'Alors je double la garde. Et je garde la garde. Et je me garde de la garde !'],
      ['pip', 'La fièvre froide. Elle ne fait confiance à personne.'],
      ['dart', 'Même pas à mon charme. C\'est grave.']
    ])],
    c7: [sc('La nuit des mensonges', [
      ['@', 'fleet', 14],
      ['nar', 'Avant le défi de la capitaine, tout l\'équipage barre l\'accès au mât.'],
      ['brasse', 'Trois tables à la suite : mentir, doser, puis jouer ensemble.'],
      ['dart', 'La première fois, j\'aurais reculé.'],
      ['vag', 'Et cette fois ?'], ['dart', 'Cette fois, je recule vers l\'avant.']
    ]), sc('Un nom murmuré', [
      ['@', 'deck', 6],
      ['pie', 'Vous voilà au pied du mât. Cadeau d\'adieu, avant que vous ne couliez.'],
      ['pie', 'Le client d\'outre-mer ne traite pas seul. On parle d\'un certain Malakor.', 'flash'],
      ['nar', 'Ton pendentif vibre. Houla détourne les yeux.'],
      ['pip', 'Qui est-ce ?'], ['pie', 'La réponse n\'est pas à vendre. Elle mord.']
    ])]
  };
  const byId = {}; A.chapters.forEach((c) => c.nodes.forEach((n) => { byId[n.id] = n; }));
  Object.keys(R).forEach((id) => {
    const n = byId[id]; if (!n) return;
    A.story['av_' + id] = R[id][0]; A.story['ap_' + id] = R[id][1];
    n.pre = 'av_' + id; n.after = ['ap_' + id];
  });
})();
