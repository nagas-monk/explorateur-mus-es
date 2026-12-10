// Ce fichier construit l'adresse utilisée pour appeler l'API des musées.
// Jusqu'à l'utilisation de l'API, la page peut lire la copie locale musees-bretagne.js.
// L'API utilisée vient de data.gouv.fr et contient la base Muséofile.

// Ces constantes identifient la ressource API à interroger.
const RESOURCE_ID = '5ccd6238-4fb0-4b2c-b14a-581909489320';
const API_BASE = `https://tabular-api.data.gouv.fr/api/resources/${RESOURCE_ID}/data/`;

// Cette liste contient les régions exactement comme elles sont écrites dans les données.
export const REGIONS = [
  'Auvergne-Rhône-Alpes',
  'Bourgogne-Franche-Comté',
  'Bretagne',
  'Centre-Val de Loire',
  'Corse',
  'Grand Est',
  'Hauts-de-France',
  'Normandie',
  'Nouvelle-Aquitaine',
  'Occitanie',
  'Pays-de-la-Loire',
  "Provence-Alpes-Côte-d'Azur",
  "Territoires et départements d'outre-mer",
  'Île-de-France',
];

// Cette adresse pointe vers la copie locale utilisée si l'API ne répond pas.
export const BACKUP_URL = './data/musees-bretagne.json';

/**
 * Returns the address that asks the API for every museum of one region.
 * An unknown region is replaced by 'Bretagne': the request is always well formed.
 * Every region has fewer than 200 museums, so one page is enough.
 * @param {string} [region]
 * @returns {string}
 */
export function buildMuseumsUrl(region = 'Bretagne') {
  // Cette région sécurisée évite d'envoyer une valeur inconnue à l'API.
  const safeRegion = REGIONS.includes(region) ? region : 'Bretagne';
  // Les paramètres demandent tous les musées de la région sur une seule page.
  const params = new URLSearchParams({ Region__exact: safeRegion, page_size: '200' });
  return `${API_BASE}?${params}`;
}
