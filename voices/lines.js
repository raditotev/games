/* Every line each game can say. make.py opens the game, runs its entry here in both languages and records the result. */
(() => {
  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), T = K.t, out = [], add = (...x) => out.push(...x);
  const nums = (a, b, g = 'n') => add(...seq(a, b).map(n => K.num(n, g)));
  const LINES = {
    'bloop-shop'() {
      const G = Object.keys(GOODS), hi = T('Здравей! Искам ', 'Hello! I would like ');
      for (const e of G) {
        for (const n of seq(1, 5)) { const m = many(e, n); add(hi + m + '.', hi + m + ',', m + ',', T('и ', 'and ') + m + '.', T('Искам ', 'I want ') + m + '.', T('Искам ', 'I want ') + m + ','); }
        for (const n of seq(1, 20)) add(T(`а в кошницата ${n === 1 ? 'е' : 'са'} ${K.num(n, GOODS[e][2])}.`, `but the basket has ${K.num(n)}.`), K.num(n, GOODS[e][2]));
        add(T(`Не искам ${GOODS[e][0]}. Върни ги на рафта.`, `I don't want any ${GOODS[e][4]}. Put them back.`));
      }
      for (const n of seq(1, 5)) add(T(`Струва ${euro(n)}. Сложи монетите.`, `That is ${euro(n)}. Put in the coins.`));
      for (const n of seq(1, 30)) { const E = euro(n).replace(/^./, c => c.toUpperCase()); add(T(`Трябват още ${euro(n)}.`, `You need ${euro(n)} more.`), T(`Върни ${euro(n)}.`, `Take back ${euro(n)}.`)); if (n <= 20) add(E + T('. Точно! Благодаря!', '. Just right! Thank you!')); }
      nums(1, 30);
      add(T('Колко струва всичко? Сметни и сложи парите.', 'How much is it all together? Add it up and put in the money.'), T('Не стигат. Сложи още.', 'Not enough yet. Add some more.'), T('Това е повече. Върни малко.', 'That is too much. Take some back.'), T('Обслужи десет клиенти!', 'You served ten customers!'));
    },
    'bloop-paths'() { nums(1, 5); for (const d in DIR) add(T(DIR[d][3], DIR[d][4])); },
    'letter-reef'() {
      for (const w in WORDS[K.lang]) add(T('Това е ', 'This is: ') + w + '.', w + '!');
      for (const c of ABC[K.lang]) { const s = sound(c); add(s, T(`Намерѝ буквата ${s}.`, `Find the letter ${s}.`), T(`Това е ${s}.`, `That is ${s}.`), T(`Търсим ${s}.`, `We need ${s}.`)); }
    },
    'bridge-builders'() {
      nums(1, 20);
      for (const n of seq(1, 20)) add(T(`Дупката е ${blocks(n)}.`, `The gap is ${blocks(n)} long.`), T(`Остава място за още ${blocks(n)}.`, `There is room for ${blocks(n)} more.`), T(`Остава място за ${blocks(n)}.`, `There is room for ${blocks(n)}.`), K.num(n) + T(' плюс', ' plus'), T('е ', 'makes ') + K.num(n) + '!');
      add(T('Сложи парчета, които я запълват точно.', 'Add pieces that fill it exactly.'), T('Твърде дълго!', 'Too long!'));
    },
    'bloop-garden'() {
      for (const p in PLANTS) { const n = called(p); add(n, T(`Порасна ${n}! Сложи растението в кошницата.`, `The ${n} is fully grown! Put it in the basket.`), T(`Браво! Ти отгледа ${n}!`, `Well done! You grew a ${n}!`)); }
      for (const n of seq(1, 3)) add(K.num(n, 'f') + T(n === 1 ? ' капка' : ' капки', n === 1 ? ' drop' : ' drops'), K.num(n, 'n') + T(n === 1 ? ' слънце' : ' слънца', n === 1 ? ' sun' : ' suns'));
    },
    'echo-cave'() {},
    'clock-town'() {
      for (const t of seq(0, 143).map(i => i * 5)) add(words(t), T(`Часовникът показва ${words(t)}.`, `The clock says ${words(t)}.`), T(`Трябва ни ${words(t)}.`, `We need ${words(t)}.`));
      for (const p of PLACES) { add(T(...p.yes)); for (const h of seq(p.from, p.to)) for (const m of seq(0, 11)) add(T(...p.ask).replace('{t}', words(h * 60 + m * 5))); }
      add(T('Нагласи часовника.', 'Set the clock.'));
    },
    'bloop-bakery'() {
      const both = m => add(m, m + ',', T('и ', 'and ') + m + '.');
      for (const e in FOOD) {
        const g = FOOD[e];
        for (const n of seq(1, 4)) both(many(g, n));
        for (const n of seq(1, 6)) { const m = T(n === 1 ? 'Трябва ни ' : 'Трябват ни ', 'We need ') + many(g, n); add(m + '.', m + ','); }
        for (const n of seq(1, 12)) add(K.num(n, g[1]), T(`а в купата ${n === 1 ? 'е' : 'са'} ${K.num(n, g[1])}.`, `but the bowl has ${K.num(n)}.`));
        add(T(`Тази рецепта е без ${g[5]}.`, `This recipe has no ${g[6]}.`));
      }
      for (const e in TOPS) {
        const g = TOPS[e];
        for (const n of seq(1, 12)) { const m = many(g, n); add(K.num(n, g[1]), T(`а на тортата ${n === 1 ? 'е' : 'са'} ${K.num(n, g[1])}.`, `but the cake has ${K.num(n)}.`)); if (n > 1) add(m, T('и ', 'and ') + m + '.', T('Искам ', 'I want ') + m + '.', T('Искам ', 'I want ') + m + ',', T('На тортата има ', 'The cake has ') + m + '.'); if (n < 5) add(each(e, n)); }
        add(T(`Не искам ${g[0]}.`, `I don't want any ${g[3]}.`));
      }
      CREAM.forEach((_, c) => { const m = decorate(c); add(cream(c), m, m + ',', T(`Искам ${cream(c)}.`, `I want ${cream(c)}.`)); });
      for (const n of [2, 3, 4, 6]) add(T(`Тортата е за ${friends(n)}.`, `The cake is for ${friends(n)}.`), T(`Тук има ${K.num(n)} парчета,`, `This one has ${K.num(n)} pieces,`), T(`а приятелите са ${PEOPLE[n]}.`, `but there are ${friends(n)}.`), part(n));
      for (const s of [1, 2, 5]) for (const n of seq(1, 5)) add(K.num(n * s));
      add(T('Сложи в купата', 'Put in the bowl'), T('Рецептата за малка торта е:', 'The recipe for a small cake is:'));
    },
    games() { add(T('Игрите на Блуп', 'Bloop Games'), ...GAMES.map(g => T(g[1], g[2]))); }
  };
  return (game, source) => {
    const all = {};
    for (const l of ['bg', 'en']) {
      K.lang = l; out.length = 0; LINES[game]();
      /* plain K.t('...', '...') lines are read straight from the code */
      for (const m of source.matchAll(/K\.t\(('(?:[^'\\]|\\.)*'|"[^"]*"), ('(?:[^'\\]|\\.)*'|"[^"]*")\)/g)) { const s = (0, eval)(m[l === 'bg' ? 1 : 2]); if (/^[A-ZА-Я].*[.!?]$/.test(s)) add(s); }
      const name = source.match(/K\.game\(\{ name: \['(.*?)', ['"](.*?)['"]\]/); if (name) add(name[l === 'bg' ? 1 : 2]);
      all[l] = [...new Set(out)].map(s => [K.clipName(s, l), s]);
    }
    return all;
  };
})()
