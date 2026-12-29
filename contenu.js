/* ============================================================
   CONTENU DU SITE — C'EST PRINCIPALEMENT CE FICHIER À MODIFIER.

   Pour ajouter un commentaire sous un titre :
   commentaire: "Votre texte ici",

   Pour ne rien afficher :
   commentaire: "",

   Évitez simplement de supprimer les guillemets et les virgules.
   ============================================================ */

const oeuvres = [
  { numero:"01", titre:"Saint-Andéol", commentaire:"", images:[
    ["assets/works/saint-andeol-3(2).jpg","Phanogramme de David Erlich — Saint-Andéol — vendu"],
    ["assets/works/saint-andelo-NB.jpg","Saint-Andéol — dessin à l'encre et au lavis"],
    ["assets/works/saint-andeol-photo.jpeg","Saint-Andéol — photographie"] ] },
  { numero:"02", titre:"Richard-Lenoir, Paris", commentaire:"", images:[
    ["assets/works/richard-lenoir-2.webp", "Richard-Lenoir, Paris — phanogramme II"],
    ["assets/works/richard-lenoir.webp", "Richard-Lenoir, Paris — phanogramme I"],
    ["assets/works/richard-lenoir-photo.webp", "Richard-Lenoir, Paris — photographie"] ] },
  { numero:"03", titre:"Sacré-Cœur, Paris", commentaire:"réalisé pendant l'exposition de novembre qui se déroulait près du sacré coeur", images:[
    ["assets/works/sacre-coeur-phanogramme.jpg","Sacré-Cœur — phanogramme — vendu"],
    ["assets/works/sacre-coeur-dessin.jpg","Sacré-Cœur — dessin à l'encre et au lavis — vendu"],
    ["assets/works/sacre-coeur-photo.jpg","Sacré-Cœur — photographie"] ] },
  { numero:"04", titre:"Place Jacques-Bonsergent, Paris", commentaire:"", images:[
    ["assets/works/jacques-bonsergent-final.webp", "Place Jacques-Bonsergent, Paris — phanogramme"],
    ["assets/works/jacques-bonsergent.webp", "Place Jacques-Bonsergent, Paris — aquarelle nocturne"],
    ["assets/works/jacques-bonsergent-3.webp", "Place Jacques-Bonsergent, Paris — dessin au lavis"],
    ["assets/works/jacques-bonsergent-2.webp", "Place Jacques-Bonsergent, Paris — dessin à l’encre"],
    ["assets/works/jacques-bonsergent-photo.webp", "Place Jacques-Bonsergent, Paris — photographie"] ] },
  { numero:"05", titre:"Porte de Vanves, Paris", commentaire:"", images:[
    ["assets/works/porte-de-vanves-4.webp", "Porte de Vanves, Paris — phanogramme"],
    ["assets/works/porte-de-vanves-3.webp", "Porte de Vanves, Paris — état intermédiaire III"],
    ["assets/works/porte-de-vanves-2.webp", "Porte de Vanves, Paris — état intermédiaire II"],
    ["assets/works/porte-de-vanves.webp", "Porte de Vanves, Paris — dessin à l’encre et au lavis"],
    ["assets/works/porte-de-vanves-photo.webp", "Porte de Vanves, Paris — photographie"] ] },
  { numero:"06", titre:"Xàtiva, Espagne", commentaire:"", images:[
    ["assets/works/xativa-phanogramme.jpg","Xàtiva — phanogramme"],
    ["assets/works/xativa-dessin.jpg","Xàtiva — dessin à l'encre et au lavis"],
    ["assets/works/xativa-photo.jpg","Xàtiva — photographie"] ] },

  { numero:"07", titre:"Vallon des Auffes, Marseille", commentaire:"Un phanogramme classique avec un premier état à l'encre", images:[
    ["assets/works/vallon-aquarelle.jpg","Phanogramme de David Erlich — Vallon des Auffes, Marseille — vendu"],
    ["assets/works/vallon-nb.jpg","Vallon des Auffes — état intermédiaire"],
    ["assets/works/vallon-photo.jpg","Vallon des Auffes — photographie"] ] },
  { numero:"08", titre:"Cascade, Saint-Gervais-les-Bains", commentaire:"Le phanogramme le plus authentique, même s'il n'est pas spectaculaire ; la version noir et blanc mérite mieux qu'une qualification d'état intermédiaire.", images:[
    ["assets/works/cascade-iii.jpg","Phanogramme de David Erlich — Cascade, Saint-Gervais-les-Bains"],
    ["assets/works/cascade-encre.jpg","Cascade — lavis phanographique"],
    ["assets/works/cascade-NV.jpg","Cascade — étude en noir et blanc"],
    ["assets/works/cascade-couleur.jpg","Cascade — étude en couleur"],
    ["assets/works/cascade-photo.jpg","Cascade — photographie"] ] },
  { numero:"09", titre:"Esztergom, Hongrie", commentaire:"un des premiers phanogrammes qui utilise comme pivot de composition la couleur", images:[
    ["assets/works/esztergom-3.jpg","Phanogramme de David Erlich — Esztergom, Hongrie — vendu"],
    ["assets/works/esztergom-lavis.jpg","Esztergom — état intermédiaire au lavis"],
    ["assets/works/Esztergom-dessin.jpg","Esztergom — dessin"],
    ["assets/works/esztergom-photo.jpg","Esztergom — photographie"] ] },
  { numero:"10", titre:"Travaux sur le canal Saint-Martin, Paris", commentaire:"la photo originale fournissait déjà une bonne partie de la palette", images:[
    ["assets/works/travaux-canal-final.jpg","Phanogramme de David Erlich — Travaux sur le canal Saint-Martin, Paris"],
    ["assets/works/travaux-canal-intermediaire.jpg","Travaux sur le canal — état intermédiaire"],
    ["assets/works/travaux-canal-photo.jpg","Travaux sur le canal — photographie"] ] },
  { numero:"11", titre:"Bac Ha, Vietnam", commentaire:"Ce phanogramme est une reprise à l'identique d'une oeuvre plus ancienne et mal réalisée", images:[
    ["assets/works/bac-ha-final.jpg","Phanogramme de David Erlich — Bac Ha, Vietnam — vendu"],
    ["assets/works/bac-ha-intermediaire.jpg","Bac Ha — style illustration"],
    ["assets/works/Bac-Ha-NB.jpg","Bac Ha — dessin en noir et blanc"],
    ["assets/works/bac-ha-photo.jpg","Bac Ha — photographie"] ] },
  { numero:"12", titre:"Rue de Lancry en hiver, Paris", commentaire:"", images:[
    ["assets/works/lancry-hiver-final.jpg","Phanogramme de David Erlich — Rue de Lancry en hiver, Paris"],
    ["assets/works/lancry-hiver-intermediaire.jpg","Lancry, hiver — lavis"],
    ["assets/works/lancry-hiver-photo.jpg","Lancry, hiver — photographie"] ] },
  { numero:"13", titre:"Quai de Jemmapes au printemps, Paris", commentaire:"", images:[
    ["assets/works/printemps-final.jpg","Phanogramme de David Erlich — Quai de Jemmapes au printemps, Paris"],
    ["assets/works/printemps-intermediaire.jpg","Quai de Jemmapes — dessin"],
    ["assets/works/printemps-photo.jpg","Quai de Jemmapes — photographie"] ] },
  { numero:"14", titre:"Rochers de Chausey", commentaire:"Ces rochers pouvaient pratiquement se suffire à eux-mêmes comme phanogramme.", images:[
    ["assets/works/chausey-final.jpg","Phanogramme de David Erlich — Rochers de Chausey"],
    ["assets/works/chausey-NB.jpg","Rochers de Chausey — phanogramme alternatif à l'encre"],
    ["assets/works/chausey-photo.jpg","Rochers de Chausey — photographie"] ] },
  { numero:"15", titre:"Autoportrait", commentaire:"", images:[
    ["assets/works/autoportrait-final.jpg","Phanogramme de David Erlich — Autoportrait"],
    ["assets/works/autoportrait-graphite.jpg","Autoportrait — graphite"],
    ["assets/works/autoportrait-lavis.jpg","Autoportrait — lavis"] ] },
  { numero:"16", titre:"Baignade sur le canal Saint-Martin", commentaire:"un phanogramme réalisé sans état intermédiaire", images: [
    ["assets/works/bains-parisiens.jpg","Phanogramme de David Erlich — Baignade sur le canal Saint-Martin — vendu"],
    ["assets/works/bains-parisiens-NB.jpg","Baignade sur le canal Saint-Martin — état post phanogramme"],
    ["assets/works/bains-parisiens-photo.jpg","Baignade sur le canal Saint-Martin — photographie (avec floutage)"] ] },
  { numero:"17", titre:"Tunis", commentaire:"Dans ce phanogramme, l'image finale a été inversée par la volonté de rompre avec une certaine monotonie dans les compositions. L'acquéreuse l'a retournéee de nouveau.", images: [
    ["assets/works/tunis-final.jpg","Tunis — vendu"],
    ["assets/works/Tunis-NB.jpg","Tunis — état intermédiaire"],
    ["assets/works/Tunis-photo.jpg","Tunis — photographie"] ] },
  { numero:"18", titre:"Saint-Vincent-de-Paul", commentaire:"", images: [
    ["assets/works/st-vincent-final.jpg","Phanogramme de David Erlich — Église Saint Vincent de Paul — vendu"],
    ["assets/works/st-vincent-prephanogramme.jpg","Église Saint-Vincent-de-Paul — pré-phanogramme"],
    ["assets/works/st-vincent-sketch.jpg","Église Saint-Vincent-de-Paul — sketch"],
    ["assets/works/st-vincent-initial.jpg","Église Saint-Vincent-de-Paul — photographie"] ] },
  {
    numero: "19",
    titre: "Château d'Eau, Paris",
    commentaire: "",
    images: [
      ["assets/works/chateau-d-eau-final.jpeg","Château d'Eau, Paris — vendu"],
      ["assets/works/Chateau-d-eau-aquarelle.jpg","Château d'Eau — vendue"],
      ["assets/works/chateau-d-eau-NB1.jpg","Château d'Eau — dessin à l'encre et lavis"],
      ["assets/works/chateau-d-eau-photo.jpg","Château d'Eau — photographie originale"]
    ]
  },
  {
    numero: "20",
    titre: "Quai de Jemmapes, Paris",
    commentaire: "",
    images: [
      ["assets/works/Jemmapes-final.jpg","Phanogramme de David Erlich — Quai de Jemmapes, Paris"],
      ["assets/works/Jemmapes-semi-final.jpg","Phanogramme intermédiairede David Erlich — Quai de Jemmapes, Paris"],
      ["assets/works/jemmapes-NB.jpg","Quai de Jemmapes — dessin à l'encre et lavis"],
      ["assets/works/jemmapes-photo.jpeg","Quai de Jemmapes — photographie originale"]
    ]
  },
  {
    numero: "21",
    titre: "Abbesses, Paris",
    commentaire: "Quatre interprétations phanographiques des Abbesses, accompagnées de deux dessins préparatoires. C'était le lieu de l'exposition",
    images: [
      ["assets/works/abbesses-ph-4.jpg","Abbesses — phanogramme IV"],
      ["assets/works/abbesses-ph-3.jpg","Abbesses — phanogramme III"],
      ["assets/works/abbesses-ph-1.jpg","Abbesses — phanogramme I"],
      ["assets/works/abbesses-2.jpg","Abbesses — dessin au lavis — vendu"],
      ["assets/works/abbesses-1.jpg","Abbesses — dessin à l'encre — vendu"]
    ]
  }
];

const autresOeuvres = [
  { numero:"22", titre:"Sierra de Xàtiva, Espagne", commentaire:"", images:[
    ["assets/autres/sierra-de-xativa.webp", "Sierra de Xàtiva, Espagne — aquarelle"] ] },
  { numero:"23", titre:"Abbesses au crépuscule, Paris", commentaire:"", images:[
    ["assets/autres/abbesses-crepuscule.webp", "Abbesses au crépuscule, Paris — encre et aquarelle"] ] },
  {
    numero: "24",
    titre: "Place Jacques-Bonsergent, Paris",
    commentaire: "",
    images: [["assets/autres/le-metro.jpg", "Encre et lavis — scène urbaine"]]
  },
  {
    numero: "25",
    titre: "Darsena del Naviglio, Milan",
    commentaire: "",
    images: [["assets/autres/canal-nuit.jpg", "Aquarelle — paysage urbain nocturne"]]
  },
  {
    numero: "26",
    titre: "Canal Saint-Martin, Paris",
    commentaire: "",
    images: [["assets/autres/canal-brume.jpg", "Aquarelle — canal dans la brume"]]
  },
  {
    numero: "27",
    titre: "Porte de Versailles, Paris",
    commentaire: "",
    images: [["assets/autres/route-eau.jpg", "Aquarelle — route et reflets"]]
  }
];
