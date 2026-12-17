import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Book from "../UI/book";
import data from "../data/data.json";

const Featured = () => {
  console.log(books);
  console.log(data.books.filter((book) => book.rating === 5).slice(0, 4));
  return (
    <section id="featured">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Featured <span className="purple">Books</span>
          </h2>
          <div className="books">
            {books
              .filter((book) => book.rating === 5)
              .slice(0, 4)
              .map((book) => (
                <book book={book} key={book.id} />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
