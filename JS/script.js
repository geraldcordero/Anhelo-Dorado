const open = document.getElementById('open');
const close = document.getElementById("close");
const nav = document.getElementById("nav");

open.addEventListener('click', () => {
    nav.classList.add('header__nav--visible');
});

close.addEventListener('click', () => {
    nav.classList.remove('header__nav--visible');
});

//Carrusel reseñas
const track = document.querySelector('.reviews__track');
const reviews = document.querySelectorAll('.review');

let index = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

/* Auto slide */
setInterval(() => {
    index = (index + 1) % reviews.length;
    updateCarousel();
}, 5000);
