import { useEffect, useState } from "react";
import LivreCard from "../Components/LivreCard";

const PageRechercheLivre = () => {
  const [recherche, setRecherche] = useState("");
  const [resultatRecherche, setResultatRecherche] = useState([]);

  // Nouveaux states pour la pagination
  const [pageActuelle, setPageActuelle] = useState(1);
  const [nombreTotalResultats, setNombreTotalResultats] = useState(0);

  // Nombre de livres affichés par page
  const limiteParPage = 10;

  const handleBlur = (event) => {
    setRecherche(event.target.value);

    // Quand on fait une nouvelle recherche, on revient à la page 1
    setPageActuelle(1);
  };

  useEffect(() => {
    if (recherche === "") {
      return;
    }

    fetch(
      `https://openlibrary.org/search.json?q=${recherche}&page=${pageActuelle}&limit=${limiteParPage}`
    )
      .then((response) => response.json())
      .then((data) => {
        setResultatRecherche(data.docs);
        setNombreTotalResultats(data.numFound);
      })
      .catch((error) => {
        console.error("Erreur pendant la requête :", error);
      });
  }, [recherche, pageActuelle]);

  const nombreTotalPages = Math.ceil(nombreTotalResultats / limiteParPage);

  const pagePrecedente = () => {
    if (pageActuelle > 1) {
      setPageActuelle(pageActuelle - 1);
    }
  };

  const pageSuivante = () => {
    if (pageActuelle < nombreTotalPages) {
      setPageActuelle(pageActuelle + 1);
    }
  };

  return (
    <>
      <main>
        <h1>Rechercher un livre</h1>

        <p>Vous êtes au bon endroit !</p>

        <form
          action=""
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <label htmlFor="recherche">Votre recherche</label>

          <input
            type="text"
            id="recherche"
            name="recherche"
            onBlur={handleBlur}
          />

          <p>Ma recherche est : {recherche}</p>

          <button type="submit">Rechercher</button>
        </form>

        {recherche !== "" && (
          <p>Nombre total de résultats : {nombreTotalResultats}</p>
        )}

        {nombreTotalResultats > 0 && (
          <div className="pagination">
            <button onClick={pagePrecedente} disabled={pageActuelle === 1}>
              Page précédente
            </button>

            <span>
              Page {pageActuelle} / {nombreTotalPages}
            </span>

            <button
              onClick={pageSuivante}
              disabled={pageActuelle === nombreTotalPages}
            >
              Page suivante
            </button>
          </div>
        )}
      </main>

      <section>
        {resultatRecherche.map((livre) => (
          <LivreCard key={livre.key} livre={livre} />
        ))}
      </section>
    </>
  );
};

export default PageRechercheLivre;