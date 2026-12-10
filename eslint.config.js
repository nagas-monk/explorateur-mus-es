// Ce fichier configure ESLint pour vérifier le code JavaScript du navigateur et des tests.
// Il impose les règles du cours : comparaisons strictes, const ou let, sans var.
// Les paramètres non utilisés restent autorisés dans les fonctions à compléter.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      eqeqeq: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-unused-vars': ['error', { args: 'none' }],
    },
  },
]);
