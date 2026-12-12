import test from 'node:test';
import assert from 'node:assert/strict';
import { indexCreator, matchesCreator, searchTerms } from '../assets/js/filterAndSearch.js';

const creator = indexCreator('Élise  · Développement C++ et [Rust]', ['youtube', 'twitch', 'design_ui/ux']);

test('les mots sont indépendants de la casse, de l’ordre, des espaces et des accents', () => {
  assert.ok(matchesCreator(creator, [], searchTerms('  developpement \n ELISE ')));
  assert.ok(matchesCreator(creator, [], searchTerms('design UI/UX')));
  assert.equal(matchesCreator(creator, [], searchTerms('ELISE incoNNU')), false);
});

test('la ponctuation est littérale, y compris les motifs de regex incomplets', () => {
  for (const search of ['C++', '[', '[Rust]']) {
    assert.ok(matchesCreator(creator, [], searchTerms(search)));
  }
  for (const search of ['.*', '(', '(a+)+$']) {
    assert.equal(matchesCreator(creator, [], searchTerms(search)), false);
  }
});

test('plateforme, sujet et recherche se combinent sans sélecteur CSS', () => {
  assert.ok(matchesCreator(creator, ['youtube', 'design_ui/ux'], ['elise']));
  assert.ok(matchesCreator(creator, ['', ''], []));
  assert.equal(matchesCreator(creator, ['twitch', 'dev_web'], []), false);
  assert.equal(matchesCreator(creator, ['twitch', 'design_ui/ux'], ['devops']), false);
  assert.ok(matchesCreator(indexCreator('IA', ['ia_&_machine_learning']), ['ia_&_machine_learning'], []));
});
