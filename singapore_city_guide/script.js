const btn = document.querySelector("#btn_burguer");
const menu = document.querySelector("#menu");

btn.addEventListener("click", () => {
    menu.classList.toggle("open");
});

const slides = document.querySelectorAll(".carousel-slide");

const next = document.querySelector("#next");
const prev = document.querySelector("#prev");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

next.addEventListener("click", () => {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
});

prev.addEventListener("click", () => {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
});