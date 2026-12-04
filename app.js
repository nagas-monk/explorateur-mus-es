// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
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

// Cette fonction affiche dans la page la liste des musées reçue.
function renderMuseums(museums) {
  // On vide la liste avant d'afficher les nouveaux résultats.
  list.textContent = '';

  // On compte le nombre de musées à afficher.
  const numberOfMuseums = museums.length;
  let museumWord = 'musée';

  // On utilise le pluriel si plusieurs musées sont affichés.
  if (numberOfMuseums > 1) {
    museumWord = 'musées';
  }

  // On écrit le résumé dans l'élément prévu à cet effet.
  summary.textContent = numberOfMuseums + ' ' + museumWord + ' sur 34';

  // On affiche un message si aucun musée ne correspond.
  if (numberOfMuseums === 0) {
    searchMessage.textContent = 'Aucun musée ne correspond à votre recherche.';
  } else {
    // Sinon, on retire tout ancien message d'erreur.
    searchMessage.textContent = '';
  }

  // On parcourt chaque musée pour créer un élément dans la liste HTML.
  for (const museum of museums) {
    // On crée une ligne de liste pour le musée.
    const item = document.createElement('li');

    // Le nom du musée ouvre sa fenêtre de détails.
    const museumLink = document.createElement('a');
    museumLink.href = '#';
    museumLink.textContent = `${museum.Nom_officiel} - ${museum.Ville}`;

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
    favoris.textContent = 'Ajouter aux favoris';
    favoris.classList.add('favoris');
    favoris.setAttribute('aria-pressed', 'false');
    favoris.addEventListener('click', () => {
      if (item.classList.contains('favoris-actifs')) {
        item.classList.remove('favoris-actifs');
        favoris.textContent = 'Ajouter aux favoris';
        favoris.setAttribute('aria-pressed', 'false');
      } else {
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
  const departmentMuseums = filterByDepartment(MUSEUMS, departmentSelect.value);

  // Puis on cherche le texte uniquement dans cette liste.
  const matchingMuseums = searchMuseums(departmentMuseums, searchText);

  // On affiche les musées trouvés.
  renderMuseums(matchingMuseums);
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

// Lors du changement de département, on appelle la fonction correspondante.
departmentSelect.addEventListener('change', handleDepartmentChange);

// Au chargement du script, on affiche tous les musées.
renderMuseums(MUSEUMS);