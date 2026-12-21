Hooks.on('babele.init', (babele) => {
  babele.register({
    module: 'ryuutama-ja',
    lang: 'ja',
    dir: 'compendium'
  });
})

// 2.x と同じキーで原文の意味が違う 1.x 用の訳。ja.json は 2.x に合わせてある。
const V1_TRANSLATIONS = {
  'RYUUTAMA.ACTOR.TRAVELER.seasonAffinity': '相性の良い季節',
  'RYUUTAMA.ITEM.CONTAINER.FIELDS.capacity.max.label': '容量',
  'RYUUTAMA.ITEM.SPELL.FIELDS.spell.target.custom.label': '対象'
};

Hooks.once('i18nInit', () => {
  if (game.i18n.lang !== 'ja' || !foundry.utils.isNewerVersion('2.0.0', game.system.version)) return;
  for (const [key, value] of Object.entries(V1_TRANSLATIONS)) {
    foundry.utils.setProperty(game.i18n.translations, key, value);
  }
});
