// пока что для теста я добавлю просто постоянные значения, т.к еще не знаю, как оформить счетчик всех продуктов. скорее всего будет реализовано через ИИ или найду какой-нибудь api ля этого, если такой существует
const products = [
  { name: /яйц|яиц/,   per100: [157, 13, 11, 1],  piece: 55 },
  { name: /овсян/,     per100: [88, 3, 2, 15],    piece: 200 },
  { name: /банан/,     per100: [96, 1.5, 0.2, 21], piece: 120 },
  { name: /греч/,      per100: [110, 4, 1, 21],   piece: 150 },
  { name: /кури/,      per100: [165, 31, 4, 0],   piece: 120 },
  { name: /творо/,     per100: [121, 17, 5, 2],   piece: 180 },
  { name: /рис/,       per100: [130, 3, 0.3, 28], piece: 150 },
  { name: /хлеб/,      per100: [250, 8, 3, 48],   piece: 30 },
  { name: /яблок/,     per100: [52, 0.3, 0.2, 14], piece: 180 },
  { name: /молок|молоч/, per100: [52, 3, 2.5, 5], piece: 200 }
];

function calculate(text) {
  const parts = String(text || '').toLowerCase().split(/,|\sи\s|\+/);
  const total = [0, 0, 0, 0];

  for (const part of parts) {
    if (!part.trim()) continue;
    const product = products.find(p => p.name.test(part));
    if (!product) return null; // незнакомый продукт

    const grams = part.match(/(\d+)\s*(г|гр|мл)(?![а-яё])/);
    const count = part.match(/\d+/);
    const weight = grams ? Number(grams[1]) : product.piece * (count ? Number(count[0]) : 1);

    product.per100.forEach((value, i) => total[i] += value * weight / 100);
  }

  const [calories, protein, fat, carbs] = total.map(Math.round);
  return calories > 0 ? { calories, protein, fat, carbs } : null;
}

module.exports = { calculate };
