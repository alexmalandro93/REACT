import React from "react";
import UndrawBooks from "../assets/Undraw_Books.svg";

const Landing = () => {
  return (
    <section id="landing">
      <header>
        <div className="header__container">
          <div className="header__description">
            <h1>Welcome to Our Library</h1>
            <h2>
              Discover your next great read with{" "}
              <span className="purple">Library</span>!
            </h2>
            <Link to="#features">
              <button className="btn">Browse Books</button>
            </Link>
          </div>
          <figure className="header__img--wrapper">
            <img
              src={UndrawBooks}
              alt="Library Illustration"
              className="header__img"
            />
          </figure>
        </div>
      </header>
    </section>
  );
};

export default Landing;
