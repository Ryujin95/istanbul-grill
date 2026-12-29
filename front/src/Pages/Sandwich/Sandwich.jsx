import { useEffect, useState } from "react";
import "./Sandwich.css";
import { ErrorState, LoadingState } from "../../Components/MenuFeedback/MenuFeedback";
import { useMenuData } from "../../hooks/useMenuData";
import { scrollToTop } from "../../utils/scrollToTop";
import MenuFilters from "../../Components/MenuFilters/MenuFilters";

const Sandwich = () => {
  const [categorieActive, setCategorieActive] = useState("viande_blanche");
  const [dockLeft, setDockLeft] = useState(false);
  const { data: sandwichs, error, isLoading, reload } = useMenuData("/car/sandwich");

  useEffect(() => {
    const onScroll = () => {
      setDockLeft(window.scrollY > 220); // seuil identique à Pizza
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = [
    { label: "Viande Blanche", value: "viande_blanche" },
    { label: "Viande Rouge", value: "rouge" },
    { label: "Mixte", value: "mixte" },
  ];

  const labelActif =
    categories.find((c) => c.value === categorieActive)?.label ?? "";

  // Fonction centrale pour changer la catégorie et scroller en haut
  const handleCategoryClick = (value) => {
    setCategorieActive(value);
    scrollToTop();
  };

  return (
    <div className={`entree-container ${dockLeft ? "filters-docked" : ""}`}>
      <h2>Nos Sandwichs - {labelActif}</h2>

      <MenuFilters categories={categories} activeCategory={categorieActive} onChange={handleCategoryClick} dockLeft={dockLeft} />

      {isLoading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!isLoading && !error && <div className="entree-grid">
        {sandwichs
          .filter((item) => item.categorie === categorieActive)
          .map((item) => (
            <div key={`${item.categorie}-${item.nom}`} className="entree-card">
              {item.image && (
                <img
                  src={`${import.meta.env.VITE_API_URL}/image/${item.image}`}
                  alt={item.nom}
                  className="entree-image"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3>{item.nom}</h3>
              {item.ingredients && (
                <p>
                  <strong>Ingrédients :</strong> {item.ingredients}
                </p>
              )}
              <p className="menu-price">
                <strong>Prix seul :</strong><span>{item.prix_seul}</span>
              </p>
              <p className="menu-price">
                <strong>Avec frites :</strong><span>{item.prix_frites}</span>
              </p>
            </div>
          ))}
      </div>}
    </div>
  );
};

export default Sandwich;
