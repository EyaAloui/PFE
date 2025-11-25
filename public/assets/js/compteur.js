async function loadCompteurs() {
    try {
    const res = await fetch("http://localhost:3000/api/compteurs")
      const compteurs = await res.json();
      console.log("✅ Données reçues:", compteurs);

      const tbody = document.getElementById("userTable");
      tbody.innerHTML = "";

      compteurs.forEach((c, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${c.numCompteur ?? "-"}</td>
          <td>${c.User ? (c.User.nom + " " + c.User.prenom) : "-"}</td>
          <td>${c.Voiture ? (c.Voiture.num_chapeau ?? "-") : "-"}</td>
          <td>${c.Voiture ? c.Voiture.matricule : "-"}</td>
          <td>${c.Voiture ? c.Voiture.type : "-"}</td>
          <td>${c.dateAchat ? new Date(c.dateAchat).toLocaleDateString() : "-"}</td>
        `;
        tbody.appendChild(tr);
      });
    } catch (err) {
      console.error("❌ Erreur loadCompteurs:", err);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 Page chargée → on appelle loadCompteurs()");
    loadCompteurs();
  });