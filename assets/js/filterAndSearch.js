// Les descriptions, les noms et les sujets participent à la recherche.
// Les caractères de ponctuation (C++, [.NET], etc.) restent littéraux.
export function normalizeSearch(text) {
  return text.toLocaleLowerCase('fr').normalize('NFD')
    .replace(/\p{M}+/gu, '').replace(/\s+/g, ' ').trim();
}

export function matchesCreator(creator, filters, words) {
  return filters.every(tag => !tag || creator.tags.has(tag))
    && words.every(word => creator.text.includes(word));
}

export function indexCreator(text, classes) {
  const tags = new Set(classes);
  const topics = Array.from(tags, tag => tag.replaceAll('_', ' ')).join(' ');
  return { tags, text: normalizeSearch(text + ' ' + topics) };
}

export function searchTerms(value) {
  return normalizeSearch(value).split(' ').filter(Boolean);
}
