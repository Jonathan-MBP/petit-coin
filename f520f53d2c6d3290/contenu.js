// =============================================================
//  CONTENU DU SITE "FAISONS CONNAISSANCE" — à modifier par ton frère
// =============================================================

const CONFIG = {
  // Prénom de ton frère : c'est lui qui reçoit les réponses, et c'est affiché clairement
  expediteur: "Mon frère",

  // Comment saluer la personne (on n'écrit pas son prénom ici : le dépôt est public)
  prenomInvitee: "toi",

  // Petit mot d'introduction, écrit par ton frère avec ses propres mots
  intro: "J'aimerais vraiment apprendre à te connaître. Pas d'obligation : réponds à ce que tu veux, passe ce que tu ne veux pas.",

  // Identifiant Formspree relié à l'adresse mail de ton frère
  formspreeId: "ID_FORMSPREE_DU_FRERE",
};

// type "texte" = réponse libre ; type "choix" = boutons à cliquer
const QUESTIONS = [
  { id: "prenom",   type: "texte", question: "Pour commencer : comment tu veux que je t'appelle ?", placeholder: "Ton prénom ou ton surnom" },
  { id: "humeur",   type: "choix", question: "Tu te sens comment aujourd'hui ?", choix: ["😊 Bien", "😴 Fatiguée", "🤩 Super", "😐 Bof", "🤔 Ça dépend"] },
  { id: "passion",  type: "texte", question: "Qu'est-ce que tu aimes faire quand tu as du temps libre ?", placeholder: "Sport, séries, musique, sorties…" },
  { id: "musique",  type: "texte", question: "Une chanson ou un artiste que tu écoutes en boucle en ce moment ?", placeholder: "" },
  { id: "plat",     type: "texte", question: "Ton plat préféré, celui qui te rend heureuse ?", placeholder: "" },
  { id: "sortie",   type: "choix", question: "Pour une sortie, tu préfères…", choix: ["☕ Un café", "🎬 Un ciné", "🌳 Une balade", "🍕 Un resto", "🎳 Une activité"] },
  { id: "reve",     type: "texte", question: "Un rêve ou un projet qui te tient à cœur ?", placeholder: "" },
  { id: "question", type: "texte", question: "Et toi, qu'est-ce que tu aimerais savoir sur moi ?", placeholder: "Pose-moi une question" },
];
