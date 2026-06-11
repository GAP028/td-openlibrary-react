import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const PageDetailLivre = () => {
  const { id } = useParams();

  const [livre, setLivre] = useState(null);

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then((response) => response.json())
      .then((data) => {
        setLivre(data);
      })
      .catch((error) => {
        console.error("Erreur pendant la récupération du détail :", error);
      });
  }, [id]);

  if (!livre) {
    return <p>Chargement du livre...</p>;
  }

  let description = "Aucune description disponible.";

  if (typeof livre.description === "string") {
    description = livre.description;
  } else if (livre.description?.value) {
    description = livre.description.value;
  }

  return (
    <main>
      <Link to="/rechercher-un-livre">Retour à la recherche</Link>

      <h1>{livre.title}</h1>

      <p>{description}</p>
    </main>
  );
};

export default PageDetailLivre;