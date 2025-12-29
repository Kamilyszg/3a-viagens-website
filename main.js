const navMenu = document.getElementById("nav-menu")
const navLink = document.querySelectorAll(".nav-link")
const hamburguer = document.getElementById("hamburguer")
const carousel = document.getElementById('reviewsCarousel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const planBtn = document.getElementById("planBtn");
const modal = document.getElementById("travelModal");
const closeModal = document.getElementById("closeModal");
const formModal = document.getElementById("travelForm");

const scrollAmount = 380;

hamburguer.addEventListener("click", ()=> {
    navMenu.classList.toggle("left-[0]")
    hamburguer.classList.toggle("ri-close-large-line")
})

navLink.forEach(link =>{
    link.addEventListener("click", ()=> {
        navMenu.classList.toggle("left-[0]")
        hamburguer.classList.toggle("ri-close-large-line")
    })
})

nextBtn.addEventListener('click', () => {
  carousel.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
});

prevBtn.addEventListener('click', () => {
  carousel.scrollBy({
    left: -scrollAmount,
    behavior: 'smooth'
  });
});

// Abrir modal
planBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
});

// Fechar modal
closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

// Fechar clicando fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
});

// Enviar formulário
formModal.addEventListener("submit", (e) => {
  e.preventDefault();

  const phone = "5518998041808";

  const name = document.getElementById("modal-name").value;
  const phoneUser = document.getElementById("modal-phone").value;
  const origin = document.getElementById("modal-origin").value;
  const destination = document.getElementById("modal-destination").value;
  const date = document.getElementById("modal-date").value;
  const people = document.getElementById("modal-people").value;
  const message = document.getElementById("modal-message").value;

  const whatsappMessage = `
    Olá! Gostaria de planejar uma viagem

    Nome: ${name}
    Telefone: ${phoneUser}
    Origem: ${origin}
    Destino: ${destination}
    Data da viagem: ${date}
    Número de pessoas: ${people}

    Mensagem:
    ${message}
    `;

  const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");

  form.reset();

  modal.classList.add("hidden");
  modal.classList.remove("flex");
});