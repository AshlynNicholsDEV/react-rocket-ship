import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useParams } from 'react-router-dom';
import Book from '../components/ui/Books';
import Price from '../components/ui/Price';
import Rating from '../components/ui/Rating';

const BookInfo = ({ books, cart, addToCart }) => {
  const { id } = useParams();
  const book = books.find((item) => String(item.id) === id);
  const isInCart = cart.some((item) => item.id === book?.id);
  const recommendedBooks = books
    .filter((item) => item.rating === 5 && item.id !== book?.id)
    .slice(0, 4);

  return (
    <div id="books__body">
      <main className="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link
                to="/books"
                className="book__selected--link"
              >
                <FontAwesomeIcon icon="arrow-left" />
                <span className="book__selected--title--top">Books</span>
              </Link>
            </div>
            {book ? (
              <>
                <div className="book__selected">
                  <figure className="book__selected--figure">
                    <img
                      className="book__selected--img"
                      src={book.url}
                      alt={book.title}
                    />
                  </figure>
                  <div className="book__selected--description">
                    <h2 className="book__selected--title">{book.title}</h2>
                    <Rating rating={book.rating} />
                    <div className="book__selected--price">
                      <Price
                        originalPrice={book.originalPrice}
                        salePrice={book.salePrice}
                      />
                    </div>
                    <div className="book__summary">
                      <h3 className="book__summary--title">Summary</h3>
                      <p className="book__summary--para">
                        {book.summary ||
                          'A summary is not available for this book yet.'}
                      </p>
                    </div>
                    {isInCart ? (
                      <Link
                        className="btn"
                        to="/cart"
                      >
                        Checkout
                      </Link>
                    ) : (
                      <button
                        className="btn"
                        type="button"
                        onClick={() => addToCart(book)}
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
                {recommendedBooks.length > 0 && (
                  <section aria-labelledby="recommended-books-heading">
                    <div className="book__selected--top">
                      <h2
                        id="recommended-books-heading"
                        className="book__selected--title--top"
                      >
                        Recommended Books
                      </h2>
                    </div>
                    <div className="books">
                      {recommendedBooks.map((item) => (
                        <Book
                          book={item}
                          key={item.id}
                        />
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <h2 className="book__selected--title">Book not found</h2>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookInfo;
