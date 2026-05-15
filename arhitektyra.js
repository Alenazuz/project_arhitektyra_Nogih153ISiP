	const themeToggle = document.getElementById('theme-toggle');

	// Функция для смены темы
	function toggleTheme() {
	 const currentTheme = document.documentElement.getAttribute('data-theme');
	 const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

	 document.documentElement.setAttribute('data-theme', newTheme);
	 localStorage.setItem('theme', newTheme);
	 }

	 // Обработчик клика
	 themeToggle.addEventListener('click', toggleTheme);

	 // Восстановление сохранённой темы при загрузке страницы
	 window.addEventListener('DOMContentLoaded', () => {
	 const savedTheme = localStorage.getItem('theme');
	 if (savedTheme) {
	 document.documentElement.setAttribute('data-theme', savedTheme);
	 }
	 });