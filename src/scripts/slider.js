let currentIndex = 0;
let autoSlideInterval;
let isPaused = false;

// Ограничиваем индекс, чтобы он не вышел за пределы допустимого диапазона
function clampIndex(index) {
  const totalItems = document.querySelectorAll('#project-slider > div').length;
  const itemsToShow = window.innerWidth < 768 ? 1 : 2;
  const totalPages = Math.ceil(totalItems / itemsToShow);
  return Math.max(0, Math.min(index, totalPages - 1));
}

// Обновляем позицию слайдера
function updateSlider() {
  const slider = document.getElementById('project-slider');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const pagination = document.querySelector('.pagination');

  if (!slider) return;

  const totalItems = document.querySelectorAll('#project-slider > div').length;
  const itemsToShow = window.innerWidth < 768 ? 1 : 2;
  const totalPages = Math.ceil(totalItems / itemsToShow);

  // Гарантируем корректный индекс
  currentIndex = clampIndex(currentIndex);

  const offset = -currentIndex * (100 / itemsToShow);
  slider.style.transform = `translateX(${offset}%)`;

  // Кнопки
  nextBtn.style.display = currentIndex >= totalPages - 1 ? 'none' : 'block';
  prevBtn.style.display = currentIndex <= 0 ? 'none' : 'block';

  // Пагинация
  if (pagination) {
    const dots = pagination.querySelectorAll('li');
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }
}

// Перейти к предыдущему слайду
function goToPrev() {
  currentIndex = clampIndex(currentIndex - 1);
  updateSlider();
  isPaused = false;
  resetAutoSlideTimer();
}

// Перейти к следующему слайду
function goToNext() {
  currentIndex = clampIndex(currentIndex + 1);
  updateSlider();
  isPaused = false;
  resetAutoSlideTimer();
}

// Создать точки пагинации
function createPagination() {
  const container = document.getElementById('project-slider-container');
  const paginationContainer = document.createElement('ul');
  paginationContainer.className = 'pagination flex justify-center mt-4 space-x-2';

  const totalItems = document.querySelectorAll('#project-slider > div').length;
  const itemsToShow = window.innerWidth < 768 ? 1 : 2;
  const totalPages = Math.ceil(totalItems / itemsToShow);

  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('li');
    dot.className = 'w-3 h-3 rounded-full bg-gray-300 cursor-pointer transition-all hover:bg-blue-500';
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateSlider();
      isPaused = false;
      resetAutoSlideTimer();
    });

    if (i === currentIndex) {
      dot.classList.add('active');
    }

    paginationContainer.appendChild(dot);
  }

  const oldPagination = container.querySelector('.pagination');
  if (oldPagination) oldPagination.remove();

  container.appendChild(paginationContainer);
}

// Запуск автопрокрутки
function startAutoSlide() {
  clearInterval(autoSlideInterval);
  isPaused = false;
  autoSlideInterval = setInterval(() => {
    if (isPaused) return;
    currentIndex = clampIndex(currentIndex + 1);
    updateSlider();
  }, 4000);
}

// Сброс таймера автопрокрутки
function resetAutoSlideTimer() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

// Инициализация слайдера
function initSlider() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', goToPrev);
    nextBtn.addEventListener('click', goToNext);
  }

  const excludedElements = [
    document.getElementById('prevBtn'),
    document.getElementById('nextBtn'),
    document.querySelector('.pagination')
  ];

  const container = document.getElementById('project-slider-container');

  container.addEventListener('pointerenter', (e) => {
    const isExcluded = excludedElements.some(el => el && el.contains(e.target));
    if (!isExcluded) isPaused = true;
  });

  container.addEventListener('pointerleave', (e) => {
    const isLeavingToExcluded = excludedElements.some(el => el && el.contains(e.relatedTarget));
    if (!isLeavingToExcluded) {
      isPaused = false;
      resetAutoSlideTimer();
    }
  });

  window.addEventListener('resize', () => {
    createPagination();
    updateSlider();
    resetAutoSlideTimer();
  });

  createPagination();
  startAutoSlide();
  updateSlider();
}

// Запуск после загрузки DOM
document.addEventListener('DOMContentLoaded', initSlider);