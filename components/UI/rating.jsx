import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from 'react';

const rating= ({ rating }) => {
  return (
    <div className="book__ratings">
      {new Array(Math.floor(book.rating)).fill(0).map((_, index) => (
          <FontAwesomeIcon icon="star" key={index} />
        ))}
        {!Number.isInteger(book.rating) && (
          <FontAwesomeIcon icon="star-half-alt" />
        )}
    </div>
  );
};

export default BookInfo;  