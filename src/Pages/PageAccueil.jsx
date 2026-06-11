import { useEffect, useState } from "react";

function PageAccueil() {
  const [auteur, setAuteur] = useState(null);

  useEffect(() => {
    fetch("https://openlibrary.org/authors/OL26320A.json")
      .then((response) => response.json())
      .then((data) => {
        setAuteur(data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération de l'auteur :", error);
      });
  }, []);

  return (
    <main>
      <h1>Page d'accueil</h1>
      <p>Bienvenue sur notre application de recherche de livres.</p>

      <h2>Auteur récupéré depuis OpenLibrary</h2>

      {auteur ? (
        <div>
          <p>
            <strong>Nom :</strong> {auteur.name}
          </p>

          <p>
            <strong>Date de naissance :</strong>{" "}
            {auteur.birth_date || "Non renseignée"}
          </p>

          <p>
            <strong>Date de décès :</strong>{" "}
            {auteur.death_date || "Non renseignée"}
          </p>

          <p>
            <strong>Clé OpenLibrary :</strong> {auteur.key}
          </p>
        </div>
      ) : (
        <p>Chargement des données de l'auteur...</p>
      )}
    </main>
  );
}

export default PageAccueil;