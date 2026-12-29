import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CallCollectPopup from '../../Components/CallCollectPopup/CallCollectPopup';
import { ArrowIcon, CutleryIcon } from '../../Components/Icons/RestaurantIcons';
import { menuCategories } from '../../data/menuCategories';
import heroImage from '../../assets/restaurant/hero-kebab.webp';
import heroMobileImage from '../../assets/restaurant/hero-kebab-mobile.webp';
import './Accueil.css'; 

// Évite les doublons en StrictMode et lors des retours sur l’accueil.
let backendWarmupStarted = false;

const Accueil = () => {
  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

    if (!apiUrl || backendWarmupStarted) return;

    backendWarmupStarted = true;
    fetch(`${apiUrl}/health`, { cache: 'no-store' }).catch(() => {});
  }, []);

  return (
    <>
      <CallCollectPopup />
      <div className="home-page">
        <section className="restaurant-hero" aria-labelledby="hero-title">
          <img className="hero-photo" src={heroImage} srcSet={heroMobileImage + ' 768w, ' + heroImage + ' 1920w'} sizes="100vw" alt="Illustration d’un sandwich kebab et de frites" width="1920" height="711" decoding="async" />
          <div className="hero-content">
            <h1 id="hero-title">Istanbul <span>Grill</span><small>Cergy</small></h1>
            <div className="red-rule" />
            <p>Spécialités turques et grillades<br />sur place, à emporter<br />et en commande téléphonique.</p>
            <a className="primary-button hero-button" href="#notre-carte"><CutleryIcon />Découvrir notre carte<ArrowIcon /></a>
          </div>
        </section>
        <section id="notre-carte" className="specialties-section" aria-labelledby="specialties-title">
          <div className="specialties-heading">
            <h2 id="specialties-title">Nos spécialités</h2>
            <svg className="restaurant-skyline" viewBox="0 0 480 110" aria-hidden="true"><path fill="currentColor" d="M0 104h480v3H0zm25-26h16v26H25zm10-38 4 38h-8zm1-23 2 23h-4zm33 69h36v18H69zm18-16c11 0 18 7 18 16H69c0-9 7-16 18-16zm37 8h17v26h-17zm8-47 4 47h-8zm0-24 2 24h-4zm28 66h31v31h-31zm15-25c16 0 28 11 28 25h-55c0-14 11-25 27-25zm36 12h69v44h-69zm35-43c26 0 47 20 47 43h-94c0-23 21-43 47-43zm-1-12h2v12h-2zm51 62h21v37h-21zm10-46 5 46h-10zm0-26 2 26h-4zm34 61h27v48h-27zm14-26c16 0 28 12 28 26h-56c0-14 12-26 28-26zm33 45h34v29h-34zm17-17c10 0 17 7 17 17h-34c0-10 7-17 17-17zm27 11h17v35h-17zm8-50 4 50h-8zm0-24 2 24h-4z" /></svg>
          </div>
          <div className="specialty-grid">
            {menuCategories.map((category) => (
              <Link className="specialty-card" key={category.route} to={category.route} aria-label={'Voir les ' + category.label.toLowerCase()}>
                <img src={category.image} alt="" loading="lazy" decoding="async" />
                <span className="specialty-label">{category.label}</span>
                <span className="specialty-arrow"><ArrowIcon /></span>
              </Link>
            ))}
          </div>
        </section>
        <section className="accueil-container restaurant-story">
          <div><span className="section-eyebrow">Restaurant Istanbul Grill</span><h2>La générosité de la cuisine turque, à Cergy.</h2><div className="red-rule" /></div>
          <div>
            <p>Situé juste en face du centre commercial des 3 Fontaines à Cergy Préfecture, le restaurant <strong>Istanbul Grill</strong> vous invite à découvrir une cuisine turque faite maison et 100% halal. Ici, chaque plat est préparé avec soin pour vous offrir une expérience généreuse et savoureuse.</p>
            <p>Vous pourrez choisir parmi une large sélection de sandwiches turcs, assiettes bien garnies, pizzas maison, pides, lahmacuns, burgers ou encore des desserts préparés avec amour comme le künefe ou le tiramisu.</p>
            <p>Nous sommes ouverts <strong>7j/7 de 11h30 à 22h</strong>. Vous pouvez venir manger sur place dans une ambiance conviviale et chaleureuse, ou bien emporter votre commande pour en profiter chez vous.</p>
            <p>Nous vous invitons à parcourir notre menu en cliquant sur les différentes catégories ci-dessus. Il y en a pour tous les goûts, que vous soyez en famille, entre amis ou seul.</p>
            <p>Alors poussez la porte du <strong>restaurant Istanbul Grill</strong> et venez vous régaler !</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Accueil;
