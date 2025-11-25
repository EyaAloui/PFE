document.addEventListener("DOMContentLoaded", () => {
  const profileNameElements = document.querySelectorAll(".profileName");
  const profileImgElements = document.querySelectorAll(".profileImg");

  const nom = localStorage.getItem("nom") || "";
  const prenom = localStorage.getItem("prenom") || "";
  const photo = localStorage.getItem("photo") || "../public/assets/images/default.png";

  // Nom complet
  const fullName = (prenom + " " + nom).trim() || "Utilisateur inconnu";

  // Mettre à jour tous les endroits où le nom doit apparaître
  profileNameElements.forEach(el => {
    el.textContent = fullName;
  });

  // Mettre à jour toutes les photos
  profileImgElements.forEach(el => {
    el.src = photo;
  });

  console.log("Image affichée :", photo);
});
