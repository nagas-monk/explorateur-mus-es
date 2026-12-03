// Project #1 — the logic: it computes, it never touches the page (no document here).
// Tested by projet-1.test.js (node --test projet-1.test.js).
// A museum is an object of the data set: { Identifiant, Nom_officiel, Ville, Departement, … }.

// US-1 — museumLabel(museum) renvoie « nom - ville » : 'musée de Dinan - Dinan'.
// Le tiret est le signe moins du clavier (-), entouré de deux espaces.
export function museumLabel({Nom_officiel : name, Ville : city}) {
  // Le nom, tiret, la ville
  return `${name} - ${city}`;
}

// US-2 — searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom
// OU la ville contient query, sans tenir compte des majuscules ni des espaces autour.
// Une recherche vide ('' ou '   ') renvoie une copie de tous les musées.
export function searchMuseums(museums, query) {
  const clearQuery = query.trim().toLowerCase();

  if (clearQuery === '') {
    return [...museums];
  }

  return museums.filter(({Nom_officiel: name, Ville: city, Departement: department}) =>
    name.toLowerCase().includes(clearQuery) ||
    city.toLowerCase().includes(clearQuery) ||
    (department && department.toLowerCase().includes(clearQuery))
  );
}

// US-3 — findMuseum(museums, id) renvoie le musée dont l'Identifiant vaut id, ou undefined.
export function findMuseum(museums, id) {
  return museums.find((museum) => museum.Identifiant === id);
}

// US-3 — filterByDepartment(museums, department) renvoie un nouveau tableau :
// les musées du département choisi, ou tous les musées si le choix est vide.
export function filterByDepartment(museums, department) {
  if (department === '') {
    return [...museums];
  }

  return museums.filter((museum) => museum.Departement === department);
}

// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.
export function countByDepartment(museums) {
  const counts = {};

  for (const museum of museums) {
    const department = museum.Departement;

    if (counts[department] === undefined || counts[department] === null) {
      counts[department] = 0;
    }

    counts[department] = counts[department] + 1;
  }

  return counts;
}

export function resultSummary(count, total) {
  if (count === 0) {
    return 'Aucun musée ne correspond.';  
  }

  if (count === 1) {
    return count + ' musée sur ' + total;
  } else {
    return count + ' musées sur ' + total;
  }
}
