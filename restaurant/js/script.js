// 1. Ouvrir et fermer le menu mobile
const burgerBtn = document.getElementById("burger-btn");
const navLinks = document.getElementById("nav-links");
burgerBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});
// 2. Vérifier le formulaire de réservation
const form = document.getElementById("res");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const date = document.getElementById("date").value;
  const personnes = document.getElementById("personnes").value;
  const message = document.getElementById("form-message");
  const aujourdhui = new Date().toISOString().split("T")[0];

  if (nom === "" || date === "" || personnes === "" || personnes < 1) {
    message.textContent = "Veuillez remplir tous les champs correctement.";
    message.style.color = "red";
  } else if (date < aujourdhui) {
    message.textContent = "La date de réservation ne peut pas être dans le passé.";
    message.style.color = "red";
  } else {
    message.textContent = "Merci " + nom + " ! Réservation confirmée pour " + personnes + " personne(s) le " + date + ".";
    message.style.color = "green";
    form.reset();
  }
});
