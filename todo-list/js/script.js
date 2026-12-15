// 1. Récupération des éléments HTML
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const liste = document.getElementById('todo-list');
const compteur = document.getElementById('compteur');
const boutonsFiltre = document.querySelectorAll('.filtre-btn');

// 2. Chargement des tâches depuis le localStorage (ou tableau vide au départ)
let taches = JSON.parse(localStorage.getItem('mesTaches')) || [];
let filtreActuel = 'toutes';

// 3. Fonction pour sauvegarder dans le localStorage
function sauvegarder() {
  localStorage.setItem('mesTaches', JSON.stringify(taches));
}

// 4. Fonction pour afficher les tâches à l'écran
function afficherTaches() {
  liste.innerHTML = '';

  // Filtrer selon le bouton actif (Toutes / Actives / Terminées)
  const tachesFiltrees = taches.filter(tache => {
    if (filtreActuel === 'actives') return !tache.terminee;
    if (filtreActuel === 'terminees') return tache.terminee;
    return true;
  });

  // Créer chaque élément <li> dans la liste
  tachesFiltrees.forEach(tache => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (tache.terminee) {
      li.classList.add('terminee');
    }

    // Texte de la tâche (clic = barrer/débarrer)
    const span = document.createElement('span');
    span.className = 'todo-texte';
    span.textContent = tache.texte;
    span.addEventListener('click', () => basculerTache(tache.id));

    // Bouton Modifier (Bonus)
    const btnEdit = document.createElement('button');
    btnEdit.className = 'btn-action btn-edit';
    btnEdit.textContent = 'Modifier';
    btnEdit.addEventListener('click', () => modifierTache(tache.id));

    // Bouton Supprimer
    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-action btn-delete';
    btnDelete.textContent = 'Supprimer';
    btnDelete.addEventListener('click', () => supprimerTache(tache.id));

    li.appendChild(span);
    li.appendChild(btnEdit);
    li.appendChild(btnDelete);
    liste.appendChild(li);
  });

  mettreAJourCompteur();
}

// 5. Mettre à jour le compteur de tâches restantes
function mettreAJourCompteur() {
  const restantes = taches.filter(t => !t.terminee).length;
  compteur.textContent = restantes <= 1
    ? `${restantes} tâche restante`
    : `${restantes} tâches restantes`;
}

// 6. Ajouter une tâche
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Empêche le rechargement de la page
  const texte = input.value.trim();
  if (texte === '') return;

  taches.push({
    id: Date.now(),
    texte: texte,
    terminee: false
  });

  input.value = '';
  sauvegarder();
  afficherTaches();
});

// 7. Cocher / Décocher une tâche
function basculerTache(id) {
  taches = taches.map(t =>
    t.id === id ? { ...t, terminee: !t.terminee } : t
  );
  sauvegarder();
  afficherTaches();
}

// 8. Modifier une tâche
function modifierTache(id) {
  const tache = taches.find(t => t.id === id);
  const nouveauTexte = prompt('Modifier la tâche :', tache.texte);
  if (nouveauTexte !== null && nouveauTexte.trim() !== '') {
    tache.texte = nouveauTexte.trim();
    sauvegarder();
    afficherTaches();
  }
}

// 9. Supprimer une tâche
function supprimerTache(id) {
  taches = taches.filter(t => t.id !== id);
  sauvegarder();
  afficherTaches();
}

// 10. Gestion des boutons de filtre
boutonsFiltre.forEach(btn => {
  btn.addEventListener('click', () => {
    boutonsFiltre.forEach(b => b.classList.remove('actif'));
    btn.classList.add('actif');
    filtreActuel = btn.dataset.filtre;
    afficherTaches();
  });
});

// Affichage initial au chargement de la page
afficherTaches();