// 1. Ouvrir et fermer le menu mobile
var burgerBtn = document.getElementById("burger-btn");
var navLinks = document.getElementById("nav-links");
var ouvert = false;

burgerBtn.onclick = function() {
  if (ouvert == false) {
    navLinks.className = "nav-links active";
    ouvert = true;
  } else {
    navLinks.className = "nav-links";
    ouvert = false;
  }
};

// 2. Vérifier le formulaire de réservation
var form = document.getElementById("res");

form.onsubmit = function(event) {
  event.preventDefault();

  var nom = document.getElementById("nom").value;
  var date = document.getElementById("date").value;
  var personnes = document.getElementById("personnes").value;

  if (nom == "" || date == "" || personnes == "" || personnes < 1) {
    document.getElementById("form-message").innerHTML = "Veuillez remplir tous les champs correctement.";
    document.getElementById("form-message").style.color = "red";
  } else {
    document.getElementById("form-message").innerHTML = "Merci " + nom + " ! Réservation confirmée pour " + personnes + " personne(s) le " + date + ".";
    document.getElementById("form-message").style.color = "green";
    form.reset();
  }
};