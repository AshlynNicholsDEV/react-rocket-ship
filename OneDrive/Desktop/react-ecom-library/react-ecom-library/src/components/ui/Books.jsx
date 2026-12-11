import { useState } from 'react';
import { Link } from 'react-router-dom';
import Price from './Price';
import Rating from './Rating';

const Book = ({ book }) => {
  const [cover, setCover] = useState(null);
  const coverStatus = cover?.url === book.url ? cover.status : 'loading';
  const isLoading = coverStatus === 'loading';
  const bookPath = `/books/${book.id}`;

  return (
    <div
      className="book"
      aria-busy={isLoading}
    >
      <Link
        to={bookPath}
        aria-label={book.title}
      >
        <figure className="book__img--wrapper">
          {coverStatus !== 'failed' && (
            <img
              key={book.url}
              className="book__img"
              src={book.url}
              alt=""
              style={
                isLoading
                  ? { position: 'absolute', visibility: 'hidden' }
                  : undefined
              }
              onLoad={() => setCover({ url: book.url, status: 'loaded' })}
              onError={() => setCover({ url: book.url, status: 'failed' })}
            />
          )}
          {isLoading && (
            <div
              className="book__img--skeleton"
              aria-hidden="true"
            />
          )}
          {coverStatus === 'failed' && (
            <div className="book__img--skeleton">Cover unavailable</div>
          )}
        </figure>
      </Link>
      {isLoading ? (
        <div aria-hidden="true">
          <div className="skeleton book__title--skeleton" />
          <div className="skeleton book__rating--skeleton" />
          <div className="skeleton book__price--skeleton" />
        </div>
      ) : (
        <>
          <div className="book__title">
            <Link
              to={bookPath}
              className="book__title--link"
            >
              {book.title}
            </Link>
          </div>
          <Rating rating={book.rating} />
          <Price
            originalPrice={book.originalPrice}
            salePrice={book.salePrice}
          />
        </>
      )}
    </div>
  );
};

export default Book;
