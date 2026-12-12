import test from 'node:test';
import assert from 'node:assert/strict';
import { indexCard, indexCreator, matchesCreator, searchTerms } from '../assets/js/filterAndSearch.js';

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

test('les classes de présentation et compteurs ne deviennent pas des mots-clés', () => {
  const elements = {
    '.Card__name': { textContent: '@Élise' },
    '.Card__description': { textContent: 'Programmer en C++' },
  };
  const entry = indexCard({
    classList: ['Card', 'twitch', 'dev_web'],
    textContent: 'E @Élise Programmer en C++ Twitter 2,7 k',
    querySelector: selector => elements[selector],
  });
  assert.ok(matchesCreator(entry, ['twitch'], searchTerms('C++ elise dev web')));
  for (const noise of ['Card', '2,7', 'Twitter']) {
    assert.equal(matchesCreator(entry, [], searchTerms(noise)), false);
  }
});
