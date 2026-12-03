// Project #1 — the logic: it computes, it never touches the page (no document here).
// Tested by projet-1.test.js (node --test projet-1.test.js).
// A museum is an object of the data set: { Identifiant, Nom_officiel, Ville, Departement, … }.

// US-1 — museumLabel(museum) renvoie « nom - ville » : 'musée de Dinan - Dinan'.
// Le tiret est le signe moins du clavier (-), entouré de deux espaces.
// Cette fonction rassemble le nom du musée et sa ville pour créer un texte complet.
export function museumLabel({Nom_officiel : name, Ville : city}) {
  // On affiche le nom, puis un tiret, puis la ville.
  return `${name} - ${city}`;
}

// US-2 — searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom
// OU la ville contient query, sans tenir compte des majuscules ni des espaces autour.
// Une recherche vide ('' ou '   ') renvoie une copie de tous les musées.

// Cette fonction cherche des musées dans plusieurs informations.
export function searchMuseums(museums, query) {
  // On supprime les espaces extérieurs et on transforme la recherche en minuscules.
  const clearQuery = query.trim().toLowerCase();

  // Si la recherche est vide, on renvoie tous les musées dans un nouveau tableau.
  if (clearQuery === '') {
    return [...museums];
  }

  // Ce tableau contiendra uniquement les musées qui correspondent.
  const results = [];

  // On examine chaque musée un par un.
  for (const museum of museums) {
    // On récupère les informations utiles et on les met en minuscules.
    const name = museum.Nom_officiel.toLowerCase();
    const city = museum.Ville.toLowerCase();
    const department = museum.Departement;

    // On vérifie si la recherche se trouve dans le nom.
    const nameMatches = name.includes(clearQuery);
    // On vérifie si la recherche se trouve dans la ville.
    const cityMatches = city.includes(clearQuery);
    // On vérifie si la recherche se trouve dans le département.
    const departmentMatches =
      department && department.toLowerCase().includes(clearQuery);

    // Si au moins une information correspond, on garde le musée.
    if (nameMatches || cityMatches || departmentMatches) {
      results.push(museum);
    }
  }

  // On renvoie la liste des musées trouvés.
  return results;
}

// US-3 — findMuseum(museums, id) renvoie le musée dont l'Identifiant vaut id, ou undefined.

// Cette fonction recherche un musée grâce à son identifiant.
export function findMuseum(museums, id) {
  // find() renvoie le premier musée correspondant, ou undefined.
  return museums.find((museum) => museum.Identifiant === id);
}

// US-3 — filterByDepartment(museums, department) renvoie un nouveau tableau :
// les musées du département choisi, ou tous les musées si le choix est vide.

// Cette fonction filtre la liste selon le département sélectionné.
export function filterByDepartment(museums, department) {
  // Si aucun département n'est choisi, on renvoie tous les musées.
  if (department === '') {
    return [...museums];
  }

  // On conserve uniquement les musées du département demandé.
  return museums.filter((museum) => museum.Departement === department);
}

// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.

// Cette fonction compte combien de musées appartiennent à chaque département.
export function countByDepartment(museums) {
  // Cet objet stockera les noms des départements et leur nombre de musées.
  const counts = {};

  // On parcourt tous les musées.
  for (const museum of museums) {
    const department = museum.Departement;

    // Si le département n'a pas encore été ajouté, on commence son compteur à zéro.
    if (counts[department] === undefined || counts[department] === null) {
      counts[department] = 0;
    }

    // On ajoute 1 au compteur du département.
    counts[department] = counts[department] + 1;
  }

  // On renvoie l'objet contenant tous les résultats.
  return counts;
}

// Cette fonction crée le message résumant le nombre de résultats.
export function resultSummary(count, total) {
  // Aucun musée ne correspond à la recherche.
  if (count === 0) {
    return 'Aucun musée ne correspond.';  
  }

  // Un seul musée correspond à la recherche.
  if (count === 1) {
    return count + ' musée sur ' + total;
  } else {
    // Plusieurs musées correspondent à la recherche.
    return count + ' musées sur ' + total;
  }
}
