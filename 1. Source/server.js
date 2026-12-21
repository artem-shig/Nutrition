// Сервер: отдаёт страницы сайта и отвечает на запросы браузера
const express = require('express');
const path = require('path');
const { calculate } = require('./calculate');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// опять же тест, чтобы показать вам, как оно будет выглядеть
const goals = { calories: 2200, protein: 120, fat: 70, carbs: 250 };
const meals = [
  { mealType: 'завтрак', text: 'Овсянка с бананом', calories: 420, protein: 15, fat: 9, carbs: 70 },
  { mealType: 'обед', text: 'Гречка, курица', calories: 680, protein: 45, fat: 28, carbs: 75 },
  { mealType: 'перекус', text: 'Творог 5%', calories: 320, protein: 22, fat: 8, carbs: 15 }
];

// ГЛАВНАЯ
app.get('/api/today', (req, res) => {
  res.json({ goals, meals, streak: 5 }); // серия пока для примера
});

// Калькулятор на главной, позже реализую как отдельную страницу, а быть может и вовсе сделаю страниц поменьше, в уме я представлял это крутым, а сейчас понимаю что это лишнее
app.post('/api/calculate', (req, res) => {
  const result = calculate(req.body.text);
  if (!result) return res.status(400).json({ error: 'Не удалось распознать продукт' });
  res.json(result);
});

// После подсчета на калькуляторе оно будет кидаться в мой рацион. на данный момент оно оформлено на главной странице в блоке "Рацион на сегодня", также на данный момент при перезапуске сервера значения слетают т.к бд не реализована, а вообще нужно?
app.post('/api/meals', (req, res) => {
  const { text, mealType } = req.body;
  const result = calculate(text);
  if (!result) return res.status(400).json({ error: 'Не удалось распознать продукт' });
  meals.push({ mealType, text, ...result });
  res.status(201).json(result);
});

// Сделал для вида, пока не функционируют
app.get(['/diary', '/goals', '/recommendations', '/streak', '/profile'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'stub.html'));
});

app.listen(3000, () => console.log('Сайт открыт: http://localhost:3000'));
