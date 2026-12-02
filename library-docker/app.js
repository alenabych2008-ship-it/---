const listElement = document.getElementById('book-list');
const countElement = document.getElementById('count');
const emptyElement = document.getElementById('empty');
const searchInput = document.getElementById('search');
const searchButton = document.getElementById('search-button');
const resetButton = document.getElementById('reset-button');

// Функция загрузки из API
async function fetchBooks(query = 'детская литература') {
  listElement.innerHTML = '<li>Загрузка данных из API...</li>';
  emptyElement.hidden = true;
  
  try {
    const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`);
    
    if (!response.ok) throw new Error('Сервер API вернул ошибку');
    
    const data = await response.json();
    renderBooks(data.docs);
  } catch (error) {
    listElement.innerHTML = '';
    emptyElement.hidden = false;
    emptyElement.textContent = `Ошибка загрузки: ${error.message}`;
    countElement.textContent = '0';
  }
}

// Функция отрисовки книг на странице
function renderBooks(books) {
  listElement.innerHTML = '';
  
  if (!books || books.length === 0) {
    emptyElement.hidden = false;
    emptyElement.textContent = 'По вашему запросу ничего не найдено';
    countElement.textContent = '0';
    return;
  }

  emptyElement.hidden = true;
  countElement.textContent = books.length;

  books.forEach(book => {
    const item = document.createElement('li');
    item.className = 'book';

    const info = document.createElement('div');
    info.className = 'book-info';

    const summary = document.createElement('p');
    summary.className = 'book-summary';
    const title = book.title || 'Без названия';
    const author = book.author_name ? book.author_name[0] : 'Автор неизвестен';
    summary.textContent = `${author} — ${title}`;
    info.appendChild(summary);

    const meta = document.createElement('p');
    meta.className = 'book-meta';
    const year = book.first_publish_year || 'Год неизвестен';
    meta.textContent = `Год первого издания: ${year}`;
    info.appendChild(meta);

    item.appendChild(info);
    listElement.appendChild(item);
  });
}

// Обработчики кнопок
searchButton.addEventListener('click', () => {
  const query = searchInput.value.trim();
  fetchBooks(query || 'детская литература');
});

resetButton.addEventListener('click', () => {
  searchInput.value = '';
  fetchBooks();
});

// Запускаем при открытии страницы
fetchBooks();