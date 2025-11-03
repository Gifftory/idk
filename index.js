
document.querySelector(".burger").addEventListener('click', function() {
    this.classList.toggle('active');
    document.querySelector('nav').classList.toggle("open");
});

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slider img');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let index = 0;

function updateSlider() {
  slider.scrollTo({
    left: slider.clientWidth * index,
    behavior: 'smooth'
  });

  // Керуємо видимістю стрілок
  prevBtn.style.display = index === 0 ? 'none' : 'block';
  nextBtn.style.display = index === slides.length - 1 ? 'none' : 'block';
}

nextBtn.addEventListener('click', () => {
  if (index < slides.length - 1) index++;
  updateSlider();
});

prevBtn.addEventListener('click', () => {
  if (index > 0) index--;
  updateSlider();
});

// Стартовий стан
updateSlider();