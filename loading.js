// Ce fichier charge les musées et gère les états de chargement, d'erreur, de succès et de liste vide.
// Il ne manipule aucun élément HTML : seuls les appels réseau et les données sont traités ici.
  
// US-4 — loadMuseums(url) demande les musées à cette adresse et renvoie une promesse du tableau
// des musées : le tableau « data » de la réponse. Si la réponse n'est pas ok (404, 500...),
// elle renvoie null.
// (Écrite avec le groupe, pendant le pas à pas.)
export async function loadMuseums(url) {
  // Ce bloc tente de récupérer les données à l'adresse indiquée.
  try {
    // On attend la réponse HTTP avant de lire son contenu.
    const response = await fetch(url);

    // Une réponse HTTP incorrecte ne contient pas les données recherchées.
    if (!response.ok) {
      return null;
    }

    // On transforme le contenu JSON reçu en objet JavaScript.
    const payload = await response.json();

    // On vérifie que la réponse possède bien une liste dans la propriété data.
    if (!payload || !Array.isArray(payload.data)) {
      return null;
    }

    // On renvoie uniquement le tableau des musées.
    return payload.data;
  } catch {
    // Toute erreur réseau ou JSON est transformée en résultat nul.
    return null;
  }
}
// US-5 — stateMessage(state) renvoie le message à afficher pour cet état :
//   'loading' : 'Chargement des musées...'
//   'error'   : 'Impossible de charger les musées. Vérifiez votre connexion, puis réessayez.'
//   'empty'   : 'Aucun musée à afficher.'
//   'success' : '' (rien à dire : la liste s'affiche)
export function stateMessage(state) {
  // Chaque état correspond à un message affiché à l'utilisateur.
  if (state === 'loading') {
    console.log("loading...");
    // Ce message indique que les données sont encore en cours de téléchargement.
    return 'Chargement des musées...';
  }
  if (state === 'error') {
    console.log("error");
    // Ce message explique qu'aucune donnée n'a pu être récupérée.
    return 'Impossible de charger les musées. Vérifiez votre connexion, puis réessayez.';
  }
  if (state === 'empty') {
    console.log("empty");
    // Ce message indique que la réponse ne contient aucun musée.
    return 'Aucun musée à afficher.';
  }
  return '';
}

// Palier 3 — loadMuseumsWithBackup(url, backupUrl) essaie d'abord url ; si ce chargement échoue,
// elle charge backupUrl. Elle renvoie une promesse d'un objet { museums, source } :
// source vaut 'api' ou 'backup'. Si les deux chargements échouent, l'erreur n'est pas attrapée.
export async function loadMuseumsWithBackup(url, backupUrl) {
  // On essaie d'abord de charger les données depuis l'API principale.
  try {
    const museums = await loadMuseums(url);
    if (museums !== null) {
      return { museums, source: 'api' };
    }
  } catch {
    // Les erreurs de requête sont déjà transformées en null par loadMuseums.
  }

  // Si l'API échoue, on charge la copie locale enregistrée dans le projet.
  const museums = await loadMuseums(backupUrl);
  // Si les deux sources échouent, on affiche une erreur explicite.
  if (museums === null) {
    throw new Error('Impossible de charger les musées');
  }
  return { museums, source: 'backup' };
}
