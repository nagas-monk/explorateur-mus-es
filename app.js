// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel, searchMuseums } from './logic.js';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const searchForm = document.querySelector('#recherche');
const searchInput = document.querySelector('#champ-recherche');
const searchMessage = document.querySelector('#erreur-recherche');

function renderMuseums(museums) {
  list.replaceChildren();
  summary.textContent = `${museums.length} musée${museums.length > 1 ? 's' : ''}`;
  searchMessage.textContent = museums.length === 0
    ? 'Aucun musée ne correspond à votre recherche.'
    : '';

  for (const museum of museums) {
    const item = document.createElement('li');
    item.textContent = museumLabel(museum);
    list.append(item);
  }
}

function updateSearch() {
  renderMuseums(searchMuseums(MUSEUMS, searchInput.value));
}

searchInput.addEventListener('input', updateSearch);
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateSearch();
});

renderMuseums(MUSEUMS);