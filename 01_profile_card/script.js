// 1. Находим нужные элементы на странице и сохраняем ссылки на них в константы
const toggleBtn = document.getElementById('toggle-btn');
const contactsBox = document.getElementById('contacts-box');

// 2. Вешаем "слушатель событий" (ожидаем клик мышью по кнопке)
toggleBtn.addEventListener('click', function () {
  // Переключаем класс 'hidden': если его не было — добавит, если был — удалит
  contactsBox.classList.toggle('hidden');

  // 3. Проверяем, скрыт ли блок сейчас, и меняем текст кнопки
  if (contactsBox.classList.contains('hidden')) {
    toggleBtn.textContent = 'Показать контакты';
  } else {
    toggleBtn.textContent = 'Скрыть контакты';
  }
});