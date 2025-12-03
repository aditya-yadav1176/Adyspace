const slider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

let slideIndex = 0;
const interval = 5000;
const transitionDuration = 1000;

const firstSlideClone = slides[0].cloneNode(true);
slider.appendChild(firstSlideClone);

function showSlides() {
    slideIndex++;

    slider.style.transition = `transform ${transitionDuration / 1000}s ease-in-out`;
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;

    if (slideIndex === totalSlides) {
        setTimeout(() => {
            slider.style.transition = 'none';
            slider.style.transform = 'translateX(0)';
            slideIndex = 0;
        }, transitionDuration);
    }
}

setInterval(showSlides, interval);