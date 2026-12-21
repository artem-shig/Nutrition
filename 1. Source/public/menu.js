const pages = {
  '/': 'Главная', '/diary': 'Мой рацион', '/goals': 'Цели КБЖУ',
  '/recommendations': 'Рекомендации', '/streak': 'Серия огонька', '/profile': 'Профиль'
};
document.getElementById('menu').innerHTML =
  '<div class="logo">Название<small>в разработке</small></div>' +
  Object.entries(pages).map(([url, title]) =>
    `<a href="${url}" class="${url === location.pathname ? 'active' : ''}">${title}</a>`
  ).join('');
