// =============================================================
//  CONTENU DU SITE — c'est le seul fichier que tu dois modifier
// =============================================================

const CONFIG = {
  // Son prénom (affiché dans les salutations)
  prenom: "Mon cœur",

  // Ton prénom (signature des mots du jour)
  signature: "Jonathan",

  // Identifiant Formspree
  formspreeId: "xvkrryad",
};

// -------------------------------------------------------------
//  Questions selon le moment de la journée
// -------------------------------------------------------------
const QUESTIONS = {
  matin: [
    "Comment tu t'es réveillée ce matin ?",
    "Tu as bien dormi ? Raconte-moi ton rêve si tu t'en souviens.",
    "Qu'est-ce qui t'attend aujourd'hui ?",
  ],
  apresmidi: [
    "Comment se passe ta journée jusqu'ici ?",
    "Qu'est-ce qui t'a fait sourire aujourd'hui ?",
    "Tu as mangé quoi de bon ce midi ?",
  ],
  soir: [
    "Comment s'est passée ta journée ?",
    "Dis-moi tout : il s'est passé quoi aujourd'hui ?",
    "Le meilleur moment de ta journée, c'était quoi ?",
  ],
  nuit: [
    "Tu ne dors pas encore ? À quoi tu penses ?",
    "Qu'est-ce qui te garde éveillée ce soir ?",
  ],
};

// -------------------------------------------------------------
//  Tes mots du jour (un par jour, ils tournent en boucle)
//  -> Remplace-les par tes propres phrases, c'est ce qui compte le plus.
// -------------------------------------------------------------
const MOTS = [
  "Je pense à toi plus souvent que tu ne l'imagines.",
  "Ton rire est mon son préféré.",
  "Aujourd'hui, prends soin de toi comme tu prends soin des autres.",
  "J'ai hâte de te voir.",
  "Tu rends mes journées plus douces, même de loin.",
  "Merci d'être toi.",
  "Peu importe la journée que tu passes, je suis fier de toi.",
];

// -------------------------------------------------------------
//  Photos du jour — libres de droits (Unsplash) : fleurs, couples, villes
//  Tu peux ajouter tes propres photos : mets-les dans un dossier "images/"
//  et ajoute par exemple "images/nous.jpg" dans la liste.
// -------------------------------------------------------------
const PHOTOS = [
  "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1591969851586-adbbd4accf81?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513061379709-ef0cd1695189?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1615280825886-fa817c0a06cc?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505811210036-052144988918?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1783236307381-8057502b2383?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1776620688995-49164dded1a7?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611416457332-946853cc75d6?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540076156429-35ffe82b7870?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1514439827219-9137a0b99245?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1775837668055-ecbda8bc66a4?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1782786661309-9a5dc5a4240a?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1605702012553-e954fbde66eb?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1471899236350-e3016bf1e69e?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541089404510-5c9a779841fc?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1679212839469-fb16a48919ce?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531819177115-428566ccfb50?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1772274503546-d9e36c8fc418?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1787839947919-f3651f829c35?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577450775949-58ec8d02cad9?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1602615576820-ea14cf3e476a?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513279922550-250c2129b13a?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1538998073820-4dfa76300194?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496602910407-bacda74a0fe4?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=900&q=70&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1785231304192-0f01d869c989?w=900&q=70&auto=format&fit=crop",
];

const FLEURS = ["🌷", "🌹", "🌸", "🌼", "🌻", "💐", "🌺"];

// -------------------------------------------------------------
//  Poèmes du jour — tous libres de droits (30 = un mois)
// -------------------------------------------------------------
const POEMES = [
  {
    titre: "Green",
    auteur: "Paul Verlaine",
    texte: `Voici des fruits, des fleurs, des feuilles et des branches,
Et puis voici mon cœur qui ne bat que pour vous.
Ne le déchirez pas avec vos deux mains blanches
Et qu'à vos yeux si beaux l'humble présent soit doux.

J'arrive tout couvert encore de rosée
Que le vent du matin vient glacer à mon front.
Souffrez que ma fatigue, à vos pieds reposée,
Rêve des chers instants qui la délasseront.

Sur votre jeune sein laissez rouler ma tête
Toute sonore encor de vos derniers baisers ;
Laissez-la s'apaiser de la bonne tempête,
Et que je dorme un peu puisque vous reposez.`,
  },
  {
    titre: "Mignonne, allons voir si la rose",
    auteur: "Pierre de Ronsard",
    texte: `Mignonne, allons voir si la rose
Qui ce matin avait déclose
Sa robe de pourpre au soleil,
A point perdu cette vesprée
Les plis de sa robe pourprée,
Et son teint au vôtre pareil.

Las ! voyez comme en peu d'espace,
Mignonne, elle a dessus la place
Las ! las ! ses beautés laissé choir !
Ô vraiment marâtre Nature,
Puisqu'une telle fleur ne dure
Que du matin jusques au soir !

Donc, si vous me croyez, mignonne,
Tandis que votre âge fleuronne
En sa plus verte nouveauté,
Cueillez, cueillez votre jeunesse :
Comme à cette fleur la vieillesse
Fera ternir votre beauté.`,
  },
  {
    titre: "Les Roses de Saadi",
    auteur: "Marceline Desbordes-Valmore",
    texte: `J'ai voulu ce matin te rapporter des roses ;
Mais j'en avais tant pris dans mes ceintures closes
Que les nœuds trop serrés n'ont pu les contenir.

Les nœuds ont éclaté. Les roses envolées
Dans le vent, à la mer s'en sont toutes allées.
Elles ont suivi l'eau pour ne plus revenir ;

La vague en a paru rouge et comme enflammée.
Ce soir, ma robe encore en est tout embaumée...
Respires-en sur moi l'odorant souvenir.`,
  },
  {
    titre: "La lune blanche",
    auteur: "Paul Verlaine",
    texte: `La lune blanche
Luit dans les bois ;
De chaque branche
Part une voix
Sous la ramée...

Ô bien-aimée.

L'étang reflète,
Profond miroir,
La silhouette
Du saule noir
Où le vent pleure...

Rêvons, c'est l'heure.

Un vaste et tendre
Apaisement
Semble descendre
Du firmament
Que l'astre irise...

C'est l'heure exquise.`,
  },
  {
    titre: "Sensation",
    auteur: "Arthur Rimbaud",
    texte: `Par les soirs bleus d'été, j'irai dans les sentiers,
Picoté par les blés, fouler l'herbe menue :
Rêveur, j'en sentirai la fraîcheur à mes pieds.
Je laisserai le vent baigner ma tête nue.

Je ne parlerai pas, je ne penserai rien :
Mais l'amour infini me montera dans l'âme,
Et j'irai loin, bien loin, comme un bohémien,
Par la Nature, — heureux comme avec une femme.`,
  },
  {
    titre: "Elle était déchaussée…",
    auteur: "Victor Hugo",
    texte: `Elle était déchaussée, elle était décoiffée,
Assise, les pieds nus, parmi les joncs penchants ;
Moi qui passais par là, je crus voir une fée,
Et je lui dis : Veux-tu t'en venir dans les champs ?

Elle me regarda de ce regard suprême
Qui reste à la beauté quand nous en triomphons,
Et je lui dis : Veux-tu, c'est le mois où l'on aime,
Veux-tu nous en aller sous les arbres profonds ?

Elle essuya ses pieds à l'herbe de la rive ;
Elle me regarda pour la seconde fois,
Et la belle folâtre alors devint pensive.
Oh ! comme les oiseaux chantaient au fond des bois !

Comme l'eau caressait doucement le rivage !
Je vis venir à moi, dans les grands roseaux verts,
La belle fille heureuse, effarée et sauvage,
Ses cheveux dans ses yeux, et riant au travers.`,
  },
  {
    titre: "L'Invitation au voyage (extrait)",
    auteur: "Charles Baudelaire",
    texte: `Mon enfant, ma sœur,
Songe à la douceur
D'aller là-bas vivre ensemble !
Aimer à loisir,
Aimer et mourir
Au pays qui te ressemble !
Les soleils mouillés
De ces ciels brouillés
Pour mon esprit ont les charmes
Si mystérieux
De tes traîtres yeux,
Brillant à travers leurs larmes.

Là, tout n'est qu'ordre et beauté,
Luxe, calme et volupté.`,
  },
  {
    titre: "Mon rêve familier",
    auteur: "Paul Verlaine",
    texte: `Je fais souvent ce rêve étrange et pénétrant
D'une femme inconnue, et que j'aime, et qui m'aime,
Et qui n'est, chaque fois, ni tout à fait la même
Ni tout à fait une autre, et m'aime et me comprend.

Car elle me comprend, et mon cœur, transparent
Pour elle seule, hélas ! cesse d'être un problème
Pour elle seule, et les moiteurs de mon front blême,
Elle seule les sait rafraîchir, en pleurant.

Est-elle brune, blonde ou rousse ? — Je l'ignore.
Son nom ? Je me souviens qu'il est doux et sonore
Comme ceux des aimés que la Vie exila.

Son regard est pareil au regard des statues,
Et, pour sa voix, lointaine, et calme, et grave, elle a
L'inflexion des voix chères qui se sont tues.`,
  },
  {
    titre: "Clair de lune",
    auteur: "Paul Verlaine",
    texte: `Votre âme est un paysage choisi
Que vont charmant masques et bergamasques
Jouant du luth et dansant et quasi
Tristes sous leurs déguisements fantasques.

Tout en chantant sur le mode mineur
L'amour vainqueur et la vie opportune,
Ils n'ont pas l'air de croire à leur bonheur
Et leur chanson se mêle au clair de lune,

Au calme clair de lune triste et beau,
Qui fait rêver les oiseaux dans les arbres
Et sangloter d'extase les jets d'eau,
Les grands jets d'eau sveltes parmi les marbres.`,
  },
  {
    titre: "En sourdine",
    auteur: "Paul Verlaine",
    texte: `Calmes dans le demi-jour
Que les branches hautes font,
Pénétrons bien notre amour
De ce silence profond.

Fondons nos âmes, nos cœurs
Et nos sens extasiés,
Parmi les vagues langueurs
Des pins et des arbousiers.

Ferme tes yeux à demi,
Croise tes bras sur ton sein,
Et de ton cœur endormi
Chasse à jamais tout dessein.

Laissons-nous persuader
Au souffle berceur et doux
Qui vient à tes pieds rider
Les ondes de gazon roux.

Et quand, solennel, le soir
Des chênes noirs tombera,
Voix de notre désespoir,
Le rossignol chantera.`,
  },
  {
    titre: "Harmonie du soir",
    auteur: "Charles Baudelaire",
    texte: `Voici venir les temps où vibrant sur sa tige
Chaque fleur s'évapore ainsi qu'un encensoir ;
Les sons et les parfums tournent dans l'air du soir ;
Valse mélancolique et langoureux vertige !

Chaque fleur s'évapore ainsi qu'un encensoir ;
Le violon frémit comme un cœur qu'on afflige ;
Valse mélancolique et langoureux vertige !
Le ciel est triste et beau comme un grand reposoir.

Le violon frémit comme un cœur qu'on afflige,
Un cœur tendre, qui hait le néant vaste et noir !
Le ciel est triste et beau comme un grand reposoir ;
Le soleil s'est noyé dans son sang qui se fige.

Un cœur tendre, qui hait le néant vaste et noir,
Du passé lumineux recueille tout vestige !
Le soleil s'est noyé dans son sang qui se fige...
Ton souvenir en moi luit comme un ostensoir !`,
  },
  {
    titre: "Parfum exotique",
    auteur: "Charles Baudelaire",
    texte: `Quand, les deux yeux fermés, en un soir chaud d'automne,
Je respire l'odeur de ton sein chaleureux,
Je vois se dérouler des rivages heureux
Qu'éblouissent les feux d'un soleil monotone ;

Une île paresseuse où la nature donne
Des arbres singuliers et des fruits savoureux ;
Des hommes dont le corps est mince et vigoureux,
Et des femmes dont l'œil par sa franchise étonne.

Guidé par ton odeur vers de charmants climats,
Je vois un port rempli de voiles et de mâts
Encor tout fatigués par la vague marine,

Pendant que le parfum des verts tamariniers,
Qui circule dans l'air et m'enfle la narine,
Se mêle dans mon âme au chant des mariniers.`,
  },
  {
    titre: "Le Balcon (extrait)",
    auteur: "Charles Baudelaire",
    texte: `Mère des souvenirs, maîtresse des maîtresses,
Ô toi, tous mes plaisirs ! ô toi, tous mes devoirs !
Tu te rappelleras la beauté des caresses,
La douceur du foyer et le charme des soirs,
Mère des souvenirs, maîtresse des maîtresses !`,
  },
  {
    titre: "Mes vers fuiraient, doux et frêles",
    auteur: "Victor Hugo",
    texte: `Mes vers fuiraient, doux et frêles,
Vers votre jardin si beau,
Si mes vers avaient des ailes,
Des ailes comme l'oiseau.

Ils voleraient, étincelles,
Vers votre foyer qui rit,
Si mes vers avaient des ailes,
Des ailes comme l'esprit.

Près de vous, purs et fidèles,
Ils accourraient nuit et jour,
Si mes vers avaient des ailes,
Des ailes comme l'amour.`,
  },
  {
    titre: "Si j'étais roi…",
    auteur: "Victor Hugo",
    texte: `Enfant ! si j'étais roi, je donnerais l'empire,
Et mon char, et mon sceptre, et mon peuple à genoux,
Et ma couronne d'or, et mes bains de porphyre,
Et mes flottes, à qui la mer ne peut suffire,
Pour un regard de vous !

Si j'étais Dieu, la terre et l'air avec les ondes,
Les anges, les démons courbés devant ma loi,
Et le profond chaos aux entrailles fécondes,
L'éternité, l'espace, et les cieux, et les mondes,
Pour un baiser de toi !`,
  },
  {
    titre: "Unité",
    auteur: "Victor Hugo",
    texte: `Par-dessus l'horizon aux collines brunies,
Le soleil, cette fleur des splendeurs infinies,
Se penchait sur la terre à l'heure du couchant ;
Une humble marguerite, éclose au bord d'un champ,
Sur un mur gris, croulant parmi l'avoine folle,
Blanche, épanouissait sa candide auréole ;
Et la petite fleur, par-dessus le vieux mur,
Regardait fixement, dans l'éternel azur,
Le grand astre épanchant sa lumière immortelle.
« Et moi, j'ai des rayons aussi ! » lui disait-elle.`,
  },
  {
    titre: "Aimons toujours ! (extrait)",
    auteur: "Victor Hugo",
    texte: `Aimons toujours ! aimons encore !
Quand l'amour s'en va, l'espoir fuit.
L'amour, c'est le cri de l'aurore,
L'amour c'est l'hymne de la nuit.

Ce que le flot dit aux rivages,
Ce que le vent dit aux vieux monts,
Ce que l'astre dit aux nuages,
C'est le mot ineffable : Aimons !`,
  },
  {
    titre: "Je vous envoie un bouquet",
    auteur: "Pierre de Ronsard",
    texte: `Je vous envoie un bouquet que ma main
Vient de trier de ces fleurs épanouies ;
Qui ne les eût à ce vêpre cueillies,
Chutes à terre elles fussent demain.

Cela vous soit un exemple certain
Que vos beautés, bien qu'elles soient fleuries,
En peu de temps cherront toutes flétries,
Et, comme fleurs, périront tout soudain.

Le temps s'en va, le temps s'en va, ma dame ;
Las ! le temps non, mais nous nous en allons,
Et tôt serons étendus sous la lame ;

Et des amours desquelles nous parlons,
Quand serons morts, n'en sera plus nouvelle.
Donc, aimez-moi, cependant qu'êtes belle.`,
  },
  {
    titre: "Quand vous serez bien vieille",
    auteur: "Pierre de Ronsard",
    texte: `Quand vous serez bien vieille, au soir, à la chandelle,
Assise auprès du feu, dévidant et filant,
Direz, chantant mes vers, en vous émerveillant :
Ronsard me célébrait du temps que j'étais belle.

Lors, vous n'aurez servante oyant telle nouvelle,
Déjà sous le labeur à demi sommeillant,
Qui au bruit de mon nom ne s'aille réveillant,
Bénissant votre nom de louange immortelle.

Je serai sous la terre et fantôme sans os :
Par les ombres myrteux je prendrai mon repos :
Vous serez au foyer une vieille accroupie,

Regrettant mon amour et votre fier dédain.
Vivez, si m'en croyez, n'attendez à demain :
Cueillez dès aujourd'hui les roses de la vie.`,
  },
  {
    titre: "Baise m'encor",
    auteur: "Louise Labé",
    texte: `Baise m'encor, rebaise-moi et baise ;
Donne m'en un de tes plus savoureux,
Donne m'en un de tes plus amoureux :
Je t'en rendrai quatre plus chauds que braise.

Las ! te plains-tu ? Çà, que ce mal j'apaise,
En t'en donnant dix autres doucereux.
Ainsi, mêlant nos baisers tant heureux,
Jouissons-nous l'un de l'autre à notre aise.

Lors double vie à chacun en suivra.
Chacun en soi et son ami vivra.
Permets m'Amour penser quelque folie :

Toujours suis mal, vivant discrètement,
Et ne me puis donner contentement
Si hors de moi ne fais quelque saillie.`,
  },
  {
    titre: "Je vis, je meurs",
    auteur: "Louise Labé",
    texte: `Je vis, je meurs ; je me brûle et me noie ;
J'ai chaud extrême en endurant froidure :
La vie m'est et trop molle et trop dure.
J'ai grands ennuis entremêlés de joie.

Tout à un coup je ris et je larmoie,
Et en plaisir maint grief tourment j'endure ;
Mon bien s'en va, et à jamais il dure ;
Tout en un coup je sèche et je verdoie.

Ainsi Amour inconstamment me mène ;
Et, quand je pense avoir plus de douleur,
Sans y penser je me trouve hors de peine.

Puis, quand je crois ma joie être certaine,
Et être au haut de mon désiré heur,
Il me remet en mon premier malheur.`,
  },
  {
    titre: "Rêvé pour l'hiver",
    auteur: "Arthur Rimbaud",
    texte: `L'hiver, nous irons dans un petit wagon rose
Avec des coussins bleus.
Nous serons bien. Un nid de baisers fous repose
Dans chaque coin moelleux.

Tu fermeras l'œil, pour ne point voir, par la glace,
Grimacer les ombres des soirs,
Ces monstruosités hargneuses, populace
De démons noirs et de loups noirs.

Puis tu te sentiras la joue égratignée...
Un petit baiser, comme une folle araignée,
Te courra par le cou...

Et tu me diras : « Cherche ! » en inclinant la tête,
— Et nous prendrons du temps à trouver cette bête
— Qui voyage beaucoup...`,
  },
  {
    titre: "Ma Bohème",
    auteur: "Arthur Rimbaud",
    texte: `Je m'en allais, les poings dans mes poches crevées ;
Mon paletot aussi devenait idéal ;
J'allais sous le ciel, Muse ! et j'étais ton féal ;
Oh ! là là ! que d'amours splendides j'ai rêvées !

Mon unique culotte avait un large trou.
— Petit-Poucet rêveur, j'égrenais dans ma course
Des rimes. Mon auberge était à la Grande-Ourse.
— Mes étoiles au ciel avaient un doux frou-frou

Et je les écoutais, assis au bord des routes,
Ces bons soirs de septembre où je sentais des gouttes
De rosée à mon front, comme un vin de vigueur ;

Où, rimant au milieu des ombres fantastiques,
Comme des lyres je tirais les élastiques
De mes souliers blessés, un pied près de mon cœur !`,
  },
  {
    titre: "L'amoureuse",
    auteur: "Paul Éluard",
    texte: `Elle est debout sur mes paupières
Et ses cheveux sont dans les miens,
Elle a la forme de mes mains,
Elle a la couleur de mes yeux,
Elle s'engloutit dans mon ombre
Comme une pierre sur le ciel.

Elle a toujours les yeux ouverts
Et ne me laisse pas dormir.
Ses rêves en pleine lumière
Font s'évaporer les soleils,
Me font rire, pleurer et rire,
Parler sans avoir rien à dire.`,
  },
  {
    titre: "La courbe de tes yeux",
    auteur: "Paul Éluard",
    texte: `La courbe de tes yeux fait le tour de mon cœur,
Un rond de danse et de douceur,
Auréole du temps, berceau nocturne et sûr,
Et si je ne sais plus tout ce que j'ai vécu
C'est que tes yeux ne m'ont pas toujours vu.

Feuilles de jour et mousse de rosée,
Roseaux du vent, sourires parfumés,
Ailes couvrant le monde de lumière,
Bateaux chargés du ciel et de la mer,
Chasseurs des bruits et sources des couleurs,

Parfums éclos d'une couvée d'aurores
Qui gît toujours sur la paille des astres,
Comme le jour dépend de l'innocence
Le monde entier dépend de tes yeux purs
Et tout mon sang coule dans leurs regards.`,
  },
  {
    titre: "Chanson de Fortunio",
    auteur: "Alfred de Musset",
    texte: `Si vous croyez que je vais dire
Qui j'ose aimer,
Je ne saurais, pour un empire,
Vous la nommer.

Nous allons chanter à la ronde,
Si vous voulez,
Que je l'adore et qu'elle est blonde
Comme les blés.

Je fais ce que sa fantaisie
Veut m'ordonner,
Et je puis, s'il lui faut ma vie,
La lui donner.

Du mal qu'une amour ignorée
Nous fait souffrir,
J'en porte l'âme déchirée
Jusqu'à mourir.

Mais j'aime trop pour que je die
Qui j'ose aimer,
Et je veux mourir pour ma mie
Sans la nommer.`,
  },
  {
    titre: "Rappelle-toi (extrait)",
    auteur: "Alfred de Musset",
    texte: `Rappelle-toi, quand l'Aurore craintive
Ouvre au Soleil son palais enchanté ;
Rappelle-toi, lorsque la nuit pensive
Passe en rêvant sous son voile argenté ;
À l'appel du plaisir lorsque ton sein palpite,
Aux doux songes du soir lorsque l'ombre t'invite,
Écoute au fond des bois
Murmurer une voix :
Rappelle-toi.`,
  },
  {
    titre: "Le Lac (extrait)",
    auteur: "Alphonse de Lamartine",
    texte: `Ô temps ! suspends ton vol, et vous, heures propices !
Suspendez votre cours :
Laissez-nous savourer les rapides délices
Des plus beaux de nos jours !

Assez de malheureux ici-bas vous implorent,
Coulez, coulez pour eux ;
Prenez avec leurs jours les soins qui les dévorent ;
Oubliez les heureux.`,
  },
  {
    titre: "Fantaisie",
    auteur: "Gérard de Nerval",
    texte: `Il est un air pour qui je donnerais
Tout Rossini, tout Mozart et tout Weber,
Un air très vieux, languissant et funèbre,
Qui pour moi seul a des charmes secrets !

Or, chaque fois que je viens à l'entendre,
De deux cents ans mon âme rajeunit :
C'est sous Louis treize ; et je crois voir s'étendre
Un coteau vert, que le couchant jaunit,

Puis un château de brique à coins de pierre,
Aux vitraux teints de rougeâtres couleurs,
Ceint de grands parcs, avec une rivière
Baignant ses pieds, qui coule entre des fleurs ;

Puis une dame, à sa haute fenêtre,
Blonde aux yeux noirs, en ses habits anciens,
Que, dans une autre existence peut-être,
J'ai déjà vue... et dont je me souviens !`,
  },
  {
    titre: "Le temps a laissé son manteau",
    auteur: "Charles d'Orléans",
    texte: `Le temps a laissé son manteau
De vent, de froidure et de pluie,
Et s'est vêtu de broderie,
De soleil luisant, clair et beau.

Il n'y a bête ni oiseau
Qu'en son jargon ne chante ou crie :
Le temps a laissé son manteau.

Rivière, fontaine et ruisseau
Portent en livrée jolie
Gouttes d'argent d'orfèvrerie ;
Chacun s'habille de nouveau :
Le temps a laissé son manteau.`,
  },
];
