import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import LibraryLogo from '../assets/library.svg';
import { Link } from 'react-router-dom';

const Nav = ({ numberOfItems }) => {
  function openMenu() {
    document.body.classList += ' menu--open';
  }
  function closeMenu() {
    document.body.classList.remove('menu--open');
  }
  return (
    <nav>
      <div className="nav_container">
        <Link to="/">
          <img src="/logo.png" className="Logo" />
          </Link>
          <ul className="nav_links">
            <li className="nav_list">
              <Link to="/" className="nav_link">
                Home
              </Link>
            </li>            
            <li className="nav_list">
              <Link to="/" className="nav_link">
                Books
              </Link>
            </li>      
            <button className="btn_menu" onClick={openMenu}>
             <FontAwesomeIcon icon="bars" /> 
            </button>
            <li className="nav_icon">
              <Link to="/cart" className="nav_link">
                <FontAwesomeIcon icon="shopping-cart" />
              </Link>
              {
                numberOfItems > 0 && <span className="cart__length">{numberOfItems}</span>
              }              
            </li>     
          </ul>
        <div className="menu_backdrop">
          <button className="btn__menu btn__menu--close" onClick={closeMenu}>
            <FontAwesomeIcon icon="times" />
          </button>
          <ul className="menu__links">
            <li className="menu__list">
              <Link to="/" className="menu_link">
                Home
              </Link>
            </li>
              <li className="menu__list">
              <Link to="/books" className="menu__link">
                Books
              </Link>
            </li>
              <li className="menu__list">
              <Link to="/cart" className="menu__link">
                Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;