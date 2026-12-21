const byId = id => document.getElementById(id);

async function load() {
  const { goals, meals, streak } = await (await fetch('/api/today')).json();

  const sum = key => meals.reduce((total, meal) => total + meal[key], 0);
  const left = goals.calories - sum('calories');

  byId('streak').textContent = streak;
  byId('eaten').textContent = sum('calories');
  byId('goal').textContent = `из ${goals.calories}`;
  byId('left').textContent = left >= 0
      ? `Сегодня осталось ${left} ккал до цели`
      : `Цель превышена на ${-left} ккал`;

  byId('bars').innerHTML = [['Белки', 'protein'], ['Жиры', 'fat'], ['Углеводы', 'carbs']]
      .map(([title, key]) =>
          `<p>${title} ${sum(key)} / ${goals[key]} г</p>
       <progress value="${sum(key)}" max="${goals[key]}"></progress>`
      ).join('');

  byId('meals').innerHTML = '';
  for (const meal of meals) {
    const li = document.createElement('li');
    // textContent безопасен: текст пользователя не станет HTML-кодом
    li.textContent = `${meal.mealType}: ${meal.text}, ${meal.calories} ккал`;
    byId('meals').append(li);
  }

  byId('advice').textContent = sum('protein') < goals.protein * 0.8
      ? 'Мало белка. Добавьте на ужин творог или куриную грудку.'
      : 'С белком всё хорошо, так держать!';
}

async function send(url) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: byId('text').value, mealType: byId('type').value })
  });
  const data = await response.json();

  byId('result').textContent = response.ok
      ? `${data.calories} ккал. Белки ${data.protein} г, жиры ${data.fat} г, углеводы ${data.carbs} г`
      : data.error;
  return response.ok;
}

byId('count').onclick = () => send('/api/calculate');
byId('save').onclick = async () => {
  if (await send('/api/meals')) {
    byId('text').value = '';
    load();
  }
};

load();