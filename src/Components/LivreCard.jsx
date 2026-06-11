import { Link } from "react-router-dom";

const LivreCard = ({ livre }) => {
  const workId = livre.key.replace("/works/", "");

  const coverUrl = livre.cover_edition_key
    ? `https://covers.openlibrary.org/b/olid/${livre.cover_edition_key}-M.jpg`
    : null;

  return (
    <article>
      {coverUrl && <img src={coverUrl} alt={livre.title} />}

      <h2>{livre.title}</h2>

      <p>
        <strong>Auteur :</strong>{" "}
        {livre.author_name ? livre.author_name.join(", ") : "Auteur inconnu"}
      </p>

      <p>
        <strong>Première publication :</strong>{" "}
        {livre.first_publish_year || "Non renseignée"}
      </p>

      <p>
        <strong>Langues :</strong>{" "}
        {livre.language ? livre.language.join(", ") : "Non renseignée"}
      </p>

      <p>
        <strong>Nombre de pages moyen :</strong>{" "}
        {livre.number_of_pages_median || "Non renseigné"}
      </p>

      <p>
        <strong>Sujets :</strong>{" "}
        {livre.subject ? livre.subject.slice(0, 3).join(", ") : "Non renseigné"}
      </p>

      <p>
        <strong>Personnes :</strong>{" "}
        {livre.person ? livre.person.slice(0, 3).join(", ") : "Non renseigné"}
      </p>

      <Link to={`/livre/${workId}`}>Voir plus de détails</Link>
    </article>
  );
};

export default LivreCard;