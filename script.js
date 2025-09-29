async function loadProverbs() {
  try {
    const response = await fetch("proverbes.json");
    const proverbes = await response.json();

    const searchBar = document.getElementById("searchBar");
    const container = document.getElementById("proverbsContainer");

    // Fonction d'affichage
    function displayProverbs(list) {
      container.innerHTML = "";
      list.forEach(proverbe => {
        const item = document.createElement("div");
        item.classList.add("proverb");
        item.innerHTML = `<strong>${proverbe.theme} :</strong> ${proverbe.texte}`;
        container.appendChild(item);
      });
    }

    // Affiche tout au chargement
    displayProverbs(proverbes);

    // Recherche en direct
    searchBar.addEventListener("input", e => {
      const searchTerm = e.target.value.toLowerCase();
      const filtered = proverbes.filter(p =>
        p.theme.toLowerCase().includes(searchTerm) ||
        p.texte.toLowerCase().includes(searchTerm)
      );
      displayProverbs(filtered);
    });
  } catch (error) {
    console.error("Erreur lors du chargement des proverbes:", error);
  }
}

// Charger après que la page soit prête
window.onload = loadProverbs;




