// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel, searchMuseums, filterByDepartment } from './logic.js';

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

function renderMuseums(museums) {
  list.textContent = '';

  const numberOfMuseums = museums.length;
  let museumWord = 'musée';

  if (numberOfMuseums > 1) {
    museumWord = 'musées';
  }

  summary.textContent = numberOfMuseums + ' ' + museumWord + ' sur 34';

  if (numberOfMuseums === 0) {
    searchMessage.textContent = 'Aucun musée ne correspond à votre recherche.';
  } else {
    searchMessage.textContent = '';
  }

  for (const museum of museums) {
    const item = document.createElement('li');
    item.textContent = museumLabel(museum) + ' ';

    const imageLink = document.createElement('a');
    imageLink.href = 'img/musee.jpg';
    imageLink.textContent = "Plus d'informations";
    imageLink.addEventListener('click', (event) => {
      event.preventDefault();
      museumName.textContent = museum.Nom_officiel;
      museumCity.textContent = museum.Ville;
      museumDepartment.textContent = museum.Departement;
      imageDialog.showModal();
    });

    item.append(imageLink);
    list.append(item);
  }
}

function updateSearch() {
  const searchText = searchInput.value;
  const departmentMuseums = filterByDepartment(MUSEUMS, departmentSelect.value);
  const matchingMuseums = searchMuseums(departmentMuseums, searchText);

  renderMuseums(matchingMuseums);
}

function handleDepartmentChange() {
  searchInput.value = '';
  updateSearch();
}

function handleSearchSubmit(event) {
  event.preventDefault();
  updateSearch();
}

searchForm.addEventListener('submit', handleSearchSubmit);
departmentSelect.addEventListener('change', handleDepartmentChange);

renderMuseums(MUSEUMS);