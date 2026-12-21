Hooks.on('babele.init', (babele) => {
  babele.register({
    module: 'ryuutama-ja',
    lang: 'ja',
    dir: 'compendium'
  });
})

// The system only matches ability shorthands such as `[[/check str dex]]` against the
// localized abbreviations, so expand the English ones used in the compendiums.
Hooks.once('setup', () => {
  if (game.i18n.lang !== 'ja') return;
  const abilities = { str: 'strength', dex: 'dexterity', int: 'intelligence', spi: 'spirit' };
  const check = CONFIG.TextEditor.enrichers.find((e) => e.id === 'check');
  if (!check) return;
  const { enricher } = check;
  check.enricher = (match, options) => {
    match.groups.config = match.groups.config.replace(
      /(?<![\w.@])(str|dex|int|spi)(?![\w.])/gi,
      (key) => abilities[key.toLowerCase()]
    );
    return enricher(match, options);
  };
});
