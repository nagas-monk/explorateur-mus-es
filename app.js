// Projet n°1 : ce fichier gère l'affichage de la page dans le navigateur.
// Il importe les fonctions qui chargent, filtrent et recherchent les musées.
import { BACKUP_URL, buildMuseumsUrl } from './api.js';
import { loadMuseumsWithBackup, stateMessage } from './loading.js';
import { searchMuseums, filterByDepartment } from './logic.js';

// On récupère les éléments HTML qui afficheront les résultats et les informations.
const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const searchForm = document.querySelector('#recherche');
const searchInput = document.querySelector('#champ-recherche');
const searchMessage = document.querySelector('#erreur-recherche');
const departmentSelect = document.querySelector('#departement');
const imageDialog = document.querySelector('#image-dialog');
const museumName = document.querySelector('#museum-name');
const museumCity = document.querySelector('#museum-city');
const museumDepartment = document.querySelector('#museum-department');
const state = document.querySelector('#etat');
const main = document.querySelector('main');

// Cette variable conserve tous les musées chargés depuis l'API ou la copie locale.
let museums = [];
const favoriteMuseumIds = new Set();

function setPageState(value) {
  main.dataset.state = value;
  main.setAttribute('aria-busy', value === 'loading' ? 'true' : 'false');
  state.textContent = stateMessage(value);
}

// Cette fonction affiche dans la page la liste des musées reçue.
function showList(visibleMuseums) {
  // On vide la liste avant d'afficher les nouveaux résultats.
  list.textContent = '';

  // On compte le nombre de musées à afficher.
  const numberOfMuseums = visibleMuseums.length;
  let museumWord = 'musée';

  // On utilise le pluriel si plusieurs musées sont affichés.
  if (numberOfMuseums > 1) {
    museumWord = 'musées';
  }

  // On écrit le résumé dans l'élément prévu à cet effet.
  summary.textContent = numberOfMuseums + ' ' + museumWord + ' sur ' + museums.length;

  // On affiche un message si aucun musée ne correspond.
  if (numberOfMuseums === 0) {
    searchMessage.textContent = 'Aucun musée ne correspond à votre recherche.';
  } else {
    // Sinon, on retire tout ancien message d'erreur.
    searchMessage.textContent = '';
  }

  // On parcourt chaque musée pour créer un élément dans la liste HTML.
  for (const museum of visibleMuseums) {
    // On crée une ligne de liste pour le musée.
    const item = document.createElement('li');

    // Le nom du musée ouvre sa fenêtre de détails.
    const museumLink = document.createElement('a');
    museumLink.href = '#';
    museumLink.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;

    // Ce bloc ouvre la fenêtre des détails lors du clic sur le nom du musée.
    museumLink.addEventListener('click', (event) => {
      event.preventDefault();

      // On remplace les textes de la fenêtre par les informations du musée.
      museumName.textContent = museum.Nom_officiel;
      museumCity.textContent = museum.Ville;
      museumDepartment.textContent = museum.Departement;

      imageDialog.showModal();
    });

    // On crée un élément pour permettre d'ajouter le musée aux favoris.
    const favoris = document.createElement('button');
    favoris.classList.add('favoris');
    const isFavorite = favoriteMuseumIds.has(museum.Identifiant);
    item.classList.toggle('favoris-actifs', isFavorite);
    favoris.textContent = isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris';
    favoris.setAttribute('aria-pressed', String(isFavorite));
    // Ce bloc ajoute ou retire le musée de la liste des favoris.
    favoris.addEventListener('click', () => {
      if (favoriteMuseumIds.has(museum.Identifiant)) {
        favoriteMuseumIds.delete(museum.Identifiant);
        item.classList.remove('favoris-actifs');
        favoris.textContent = 'Ajouter aux favoris';
        favoris.setAttribute('aria-pressed', 'false');
      } else {
        favoriteMuseumIds.add(museum.Identifiant);
        item.classList.add('favoris-actifs');
        favoris.textContent = 'Retirer des favoris';
        favoris.setAttribute('aria-pressed', 'true');
      }
    });

    // Le nom est cliquable, la ville reste affichée à côté.
    item.append(museumLink);
    item.append(favoris);
    list.append(item);
  }
}

// Cette fonction met à jour les résultats après une recherche.
function updateSearch() {
  // On récupère le texte écrit dans le champ de recherche.
  const searchText = searchInput.value;

  // On conserve d'abord les musées du département sélectionné.
  const departmentMuseums = filterByDepartment(museums, departmentSelect.value);

  // Puis on cherche le texte uniquement dans cette liste.
  const matchingMuseums = searchMuseums(departmentMuseums, searchText);

  // On affiche les musées trouvés.
  showList(matchingMuseums);
}

// Cette fonction réagit au changement de département.
function handleDepartmentChange() {
  // On vide la recherche précédente.
  searchInput.value = '';

  // On lance une nouvelle mise à jour des résultats.
  updateSearch();
}

// Cette fonction réagit à l'envoi du formulaire de recherche.
function handleSearchSubmit(event) {
  // On empêche le formulaire de recharger la page.
  event.preventDefault();

  // On lance la recherche avec les valeurs actuelles.
  updateSearch();
}

// Lors de l'envoi du formulaire, on appelle la fonction de recherche.
searchForm.addEventListener('submit', handleSearchSubmit);
searchInput.addEventListener('input', updateSearch);

// Lors du changement de département, on appelle la fonction correspondante.
departmentSelect.addEventListener('change', handleDepartmentChange);

// async : cette fonction attend la réponse des sources de données
async function start() {
  // await : on attend les musées, sans bloquer la page
  // Cette fonction affiche l'état de chargement puis demande les musées.
  setPageState('loading');
  list.textContent = '';
  summary.textContent = '';
  searchMessage.textContent = '';

  // Ce bloc essaie de charger les données et de gérer les erreurs.
  try {
    // Ce bloc attend le chargement puis conserve les musées reçus.
    const result = await loadMuseumsWithBackup(
      buildMuseumsUrl('Bretagne'),
      BACKUP_URL,
    );
    museums = result.museums;

    // Aucun résultat reçu signifie qu'il n'y a aucun musée à afficher.
    if (museums.length === 0) {
      setPageState('empty');
       console.log("empty");
      return;
    }

    // Une liste non vide est affichée après la fin du chargement.
    setPageState('success');
    showList(museums);
    console.log("success");
  } catch (error) {
    // En cas d'échec définitif, la liste est vidée et une erreur est affichée.
    museums = [];
    setPageState('error');
    console.error(error);
  }
}

// Au chargement de la page : on lance la demande
start();