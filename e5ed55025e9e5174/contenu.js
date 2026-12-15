// =============================================================
//  CONTENU DU SITE — c'est le seul fichier que tu dois modifier
// =============================================================

const CONFIG = {
  // Son prénom (affiché dans les salutations)
  prenom: "Mon cœur",

  // Ton prénom (signature des mots du jour)
  signature: "Jonathan",

  // Identifiant Formspree : crée un formulaire sur https://formspree.io
  // puis colle ici la fin de l'URL, ex : "https://formspree.io/f/abcdwxyz" -> "abcdwxyz"
  formspreeId: "TON_ID_FORMSPREE",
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
//  Photos (optionnel) : mets tes images dans un dossier "images/"
//  et ajoute leur nom ici. Si la liste est vide, une fleur s'affiche.
// -------------------------------------------------------------
const PHOTOS = [
  // "images/nous-plage.jpg",
];

const FLEURS = ["🌷", "🌹", "🌸", "🌼", "🌻", "💐", "🌺"];

// -------------------------------------------------------------
//  Poèmes du jour — tous libres de droits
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
];
