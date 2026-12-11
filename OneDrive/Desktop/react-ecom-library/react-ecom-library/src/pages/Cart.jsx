import { Link } from 'react-router-dom';
import EmptyCart from '../assets/empty_cart.svg';

const formatPrice = (cents) => `$${(cents / 100).toFixed(2)}`;
const unitPrice = (book) =>
  Math.round((book.salePrice ?? book.originalPrice) * 100);

const Cart = ({ cart, changeQuantity, removeItem }) => {
  const total = cart.reduce(
    (sum, book) => sum + unitPrice(book) * book.quantity,
    0,
  );
  // The lesson treats 10% of the displayed total as included demo tax.
  const tax = Math.round(total * 0.1);
  const subtotal = total - tax;

  return (
    <div id="books__body">
      <main className="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h1 className="book__selected--title--top cart__title">Cart</h1>
            </div>
            {cart.length === 0 ? (
              <div className="cart__empty">
                <img
                  className="cart__empty--img"
                  src={EmptyCart}
                  alt=""
                />
                <h2>Your cart is empty.</h2>
                <Link
                  className="btn"
                  to="/books"
                >
                  Browse books
                </Link>
              </div>
            ) : (
              <>
                <div className="cart__header">
                  <span className="cart__book">Book</span>
                  <span className="cart__quantity">Quantity</span>
                  <span className="cart__total">Price</span>
                </div>
                {cart.map((book) => {
                  const price = unitPrice(book);
                  return (
                    <div
                      className="cart__item"
                      key={book.id}
                    >
                      <div className="cart__book">
                        <img
                          className="cart__book--img"
                          src={book.url}
                          alt=""
                        />
                        <div className="cart__book--info">
                          <Link
                            className="cart__book--title"
                            to={`/books/${book.id}`}
                          >
                            {book.title}
                          </Link>
                          <span className="cart__book--price">
                            {formatPrice(price)}
                          </span>
                          <button
                            className="cart__book--remove"
                            type="button"
                            aria-label={`Remove ${book.title}`}
                            onClick={() => removeItem(book.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <div className="cart__quantity">
                        <input
                          className="cart__input"
                          type="number"
                          aria-label={`Quantity for ${book.title}`}
                          min={1}
                          max={99}
                          step={1}
                          value={book.quantity}
                          onChange={(event) =>
                            changeQuantity(book.id, event.target.valueAsNumber)
                          }
                        />
                      </div>
                      <span className="cart__total">
                        {formatPrice(price * book.quantity)}
                      </span>
                    </div>
                  );
                })}
                <div className="total">
                  <div className="total__item total__sub-total">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="total__item">
                    <span>Tax (included)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="total__item total__price">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <button
                    className="btn btn__checkout"
                    type="button"
                    onClick={() =>
                      window.alert('Checkout is unavailable in this demo.')
                    }
                  >
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
