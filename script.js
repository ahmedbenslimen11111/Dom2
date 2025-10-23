// Attendre que le contenu HTML soit chargé
document.addEventListener("DOMContentLoaded", function() {
  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  // Fonction pour générer une couleur aléatoire
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Quand on clique sur le bouton → changer la couleur de la boîte
  button.addEventListener("click", function() {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});
