import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import halalLogo from '../../assets/100-halal-sticker-label_24886-318.avif';
import { menuCategories } from '../../data/menuCategories';
import { PhoneIcon } from '../Icons/RestaurantIcons';
import styles from './Header.module.css';

const Header = () => {
  const [isPlatsOpen, setIsPlatsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => {
    setIsPlatsOpen(false);
    setIsMobileMenuOpen(false);
  };
  const toggleMobileMenu = () => {
    if (isMobileMenuOpen) setIsPlatsOpen(false);
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const navClass = ({ isActive }) => styles.navItem + (isActive ? ' ' + styles.active : '');

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.brand}>
          <NavLink to="/" className={styles.brandLink} onClick={closeMobileMenu} aria-label="Istanbul Grill — Accueil">
            <div className={styles.enseigne}>
              <h4>RESTAURANT</h4>
              <h1><span>I</span>STANBUL</h1>
              <div className={styles.grill}><p /><h3>GRILL</h3><p /></div>
            </div>
          </NavLink>
          <img src={halalLogo} alt="Logo Halal" className={styles.logoHalal} width="110" height="110" />
          <div className={styles.logo7j7} aria-label="Ouvert 7 jours sur 7, de 11h30 à 22h">
            <h5>7J/7</h5><h6>11H30-22H</h6>
          </div>
        </div>
        <nav id="main-navigation" className={styles.nav + (isMobileMenuOpen ? ' ' + styles.navOpen : '')} aria-label="Navigation principale">
          <NavLink to="/" onClick={closeMobileMenu} className={navClass}>Accueil</NavLink>
          <div className={styles.mobileDropdown}>
            <button type="button" className={styles.platsToggle} aria-expanded={isPlatsOpen} aria-controls="plats-menu" onClick={() => setIsPlatsOpen((open) => !open)}>
              Plats <span aria-hidden="true">⌄</span>
            </button>
            <div id="plats-menu" className={styles.dropdownContent + (isPlatsOpen ? ' ' + styles.open : '')}>
              {menuCategories.slice(0, 4).map((category) => (
                <NavLink key={category.route} to={category.route} onClick={closeMobileMenu} className={navClass}>{category.label}</NavLink>
              ))}
            </div>
          </div>
          {menuCategories.map((category, index) => (
            <NavLink key={category.route} to={category.route} onClick={closeMobileMenu} className={(state) => navClass(state) + (index < 4 ? ' ' + styles.desktopDishLink : '')}>
              {category.label}
            </NavLink>
          ))}
        </nav>
        <a className={styles.phoneLink} href="tel:0130322169" aria-label="Appeler le restaurant au 01 30 32 21 69"><PhoneIcon /><span>01 30 32 21 69</span></a>
        <button type="button" className={styles.menuToggle} aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={isMobileMenuOpen} aria-controls="main-navigation" onClick={toggleMobileMenu}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
};

export default Header;
