
// HAMBURGER MENU
const btn = document.querySelector("#btn_burguer");
const menu = document.querySelector("#menu");

if (btn && menu) {
    btn.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen);
    });
}


// CAROUSEL
const slides = document.querySelectorAll(".carousel-slide");
const next = document.querySelector("#next");
const prev = document.querySelector("#prev");

let currentSlide = 0;

function showSlide(index) {
    if (slides.length === 0) return;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

if (slides.length > 0 && next && prev) {
    showSlide(currentSlide);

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
}


// CONTACT FORM - NAME VALIDATION
const nameInput = document.querySelector("#name");

if (nameInput) {
    nameInput.addEventListener("input", () => {
        const name = nameInput.value.trim();

        let errorMessage = nameInput.parentElement.querySelector(".error-message");

        if (!errorMessage) {
            errorMessage = document.createElement("p");
            errorMessage.classList.add("error-message");
            nameInput.parentElement.appendChild(errorMessage);
        }

        if (name.length === 0) {
            nameInput.classList.remove("input-error", "input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";


        } else if (name.length < 2) {
            nameInput.classList.add("input-error");
            nameInput.classList.remove("input-success");
            errorMessage.textContent = "Name must contain at least 2 characters.";
            errorMessage.style.display = "block";

        } else {
            nameInput.classList.remove("input-error");
            nameInput.classList.add("input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";
        }
    });
}
// CONTACT FORM - PHONE VALIDATION

const phoneInput = document.querySelector("#phone");

if (phoneInput) {
    phoneInput.addEventListener("input", () => {
        const phone = phoneInput.value.trim();

        let errorMessage = phoneInput.parentElement.querySelector(".error-message");

        if (!errorMessage) {
            errorMessage = document.createElement("p");
            errorMessage.classList.add("error-message");
            phoneInput.parentElement.appendChild(errorMessage);
        }

        if (phone.length === 0) {
            phoneInput.classList.remove("input-error", "input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";

        } else if (!phone.match(/^[0-9+() -]{7,20}$/)) {
            phoneInput.classList.add("input-error");
            phoneInput.classList.remove("input-success");
            errorMessage.textContent = "Please enter a valid phone number.";
            errorMessage.style.display = "block";
        } else {
            phoneInput.classList.remove("input-error");
            phoneInput.classList.add("input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";
        }
    });
}

// CONTACT FORM - EMAIL VALIDATION

const emailInput = document.querySelector("#email");

if (emailInput) {
    emailInput.addEventListener("input", () => {
        const email = emailInput.value.trim();

        let errorMessage = emailInput.parentElement.querySelector(".error-message");

        if (!errorMessage) {
            errorMessage = document.createElement("p");
            errorMessage.classList.add("error-message");
            emailInput.parentElement.appendChild(errorMessage);
        }

        if (email.length === 0) {
            emailInput.classList.remove("input-error", "input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";

        } else if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            emailInput.classList.add("input-error");
            emailInput.classList.remove("input-success");
            errorMessage.textContent = "Please enter a valid email address.";
            errorMessage.style.display = "block";
        } else {
            emailInput.classList.remove("input-error");
            emailInput.classList.add("input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";
        }
    });
}

// CONTACT FORM - MESSAGE VALIDATION

const messageInput = document.querySelector("#message");

if (messageInput) {
    messageInput.addEventListener("input", () => {
        const message = messageInput.value.trim();

        let errorMessage = messageInput.parentElement.querySelector(".error-message");

        if (!errorMessage) {
            errorMessage = document.createElement("p");
            errorMessage.classList.add("error-message");
            messageInput.parentElement.appendChild(errorMessage);
        }

        if (message.length === 0) {
            messageInput.classList.remove("input-error", "input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";

        } else if (message.length < 10 || message.length > 1000) {
            messageInput.classList.add("input-error");
            messageInput.classList.remove("input-success");
            errorMessage.textContent = "Message must be between 10 and 1000 characters.";
        } else {
            messageInput.classList.remove("input-error");
            messageInput.classList.add("input-success");
            errorMessage.textContent = "";
            errorMessage.style.display = "none";
        }
    });
}

// CONTACT FORM VALIDATION


const contactForm = document.querySelector("#contact-form");

if (contactForm) {

    // Criar a mensagem de feedback
    let feedback = document.createElement("p");
    feedback.classList.add("form-feedback");
    contactForm.appendChild(feedback);

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#name");
        const phone = document.querySelector("#phone");
        const email = document.querySelector("#email");
        const message = document.querySelector("#message");

        let isValid = true;

        if (name.value.trim().length < 2) {
            isValid = false;
            name.classList.add("input-error");
        } else {
            name.classList.remove("input-error");
        }

        if (!phone.value.trim().match(/^[0-9+() -]{7,20}$/)) {
            isValid = false;
            phone.classList.add("input-error");
        } else {
            phone.classList.remove("input-error");
        }

        if (!email.value.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            isValid = false;
            email.classList.add("input-error");
        } else {
            email.classList.remove("input-error");
        }

        if (message.value.trim().length < 10 || message.value.trim().length > 1000) {
            isValid = false;
            message.classList.add("input-error");
        } else {
            message.classList.remove("input-error");
        }

        if (isValid) {
            feedback.textContent = "Form submitted successfully!";
            feedback.style.color = "#2e9d55";
            feedback.classList.add("show");

            contactForm.reset();

            document.querySelectorAll(".input-error, .input-success")
                .forEach(field => {
                    field.classList.remove("input-error", "input-success");
                });

        } else {
            feedback.textContent = "Form not submitted. Please check the errors in the form.";
            feedback.style.color = "#e53935";
            feedback.classList.add("show");
        }
    });


    contactForm.addEventListener("input", function() {
        feedback.textContent = "";
        feedback.classList.remove("show");
        feedback.hidden = true;
        feedback.style.display = "none";
    });
}