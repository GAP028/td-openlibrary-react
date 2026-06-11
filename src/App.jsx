import { Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout";
import PageAccueil from "./Pages/PageAccueil";
import PageRechercheLivre from "./Pages/PageRechercheLivre";
import PageDetailLivre from "./Pages/PageDetailLivre";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<PageAccueil />} />
        <Route path="rechercher-un-livre" element={<PageRechercheLivre />} />
        <Route path="livre/:id" element={<PageDetailLivre />} />
      </Route>
    </Routes>
  );
}

export default App;