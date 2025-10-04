// Exemple simple : effet sur le scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header nav");
  if (window.scrollY > 50) {
    header.style.background = "#111";
  } else {
    header.style.background = "#222";
  }
});
// Fonction pour ouvrir un modal
function openModal(id) {
  document.getElementById(id).style.display = "block";
}

// Fonction pour fermer un modal
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Fermer le modal si on clique en dehors
window.onclick = function(event) {
  const modals = document.querySelectorAll(".modal");
  modals.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
}
