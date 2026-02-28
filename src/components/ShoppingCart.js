import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalItems, getSubtotal } = useCart();

  const shipping = cartItems.length === 0 ? 0 : 5.00;
  const subtotal = getSubtotal();
  const total = subtotal + shipping;
  const itemCount = getTotalItems();

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="material-icons logo-icon">sports_esports</span>
            <span className="logo-text">GAME<span style={{ color: 'var(--primary)' }}>STORE</span></span>
          </div>
          <nav className="nav-links">
            <Link to="/" className="nav-link">Inici</Link>
            <Link to="/catalog" className="nav-link">Catàleg</Link>
            <Link to="/offers" className="nav-link">Novetats</Link>
          </nav>
          <div className="header-actions">
            <Link to="/cart" className="cart-link">
              <span className="material-icons">shopping_cart</span>
              <span className="cart-badge">{itemCount}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="cart-main">
        <div className="container">
          <h1 className="cart-title">EL MEU CARRET</h1>

          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart-message">
                  <p>El carret està buit.</p>
                  <Link to="/catalog" className="continue-shopping-btn">Continuar comprant</Link>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-platform">Plataforma: {item.platform}</p>
                      <p className={`stock-status ${item.stock === 'in' ? 'in-stock' : 'last-units'}`}>
                        <span className="material-icons">
                          {item.stock === 'in' ? 'check_circle' : 'warning'}
                        </span>
                        {item.stock === 'in' ? 'En estoc' : 'Darreres unitats'}
                      </p>
                    </div>
                    <div className="item-quantity">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <span className="material-icons">remove</span>
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <span className="material-icons">add</span>
                      </button>
                    </div>
                    <div className="item-price">
                      <span className="price">{item.price.toFixed(2)}€</span>
                      <button onClick={() => removeFromCart(item.id)} className="remove-btn" title="Eliminar producte">
                        <span className="material-icons">close</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="cart-summary">
              <div className="summary-card">
                <h2>Resum de la comanda</h2>
                <div className="summary-row">
                  <span>Subtotal ({itemCount} articles)</span>
                  <span>{subtotal.toFixed(2)}€</span>
                </div>
                <div className="summary-row">
                  <span>Enviament</span>
                  <span>{shipping.toFixed(2)}€</span>
                </div>
                <div className="summary-row text-sm">
                  <span>Impostos inclosos</span>
                  <span className="italic">21% IVA</span>
                </div>
                <div className="summary-total">
                  <span>TOTAL</span>
                  <span>{total.toFixed(2)}€</span>
                </div>
                <Link to="/checkout" className="checkout-btn">
                  <span>FINALITZAR COMPRA</span>
                  <span className="material-icons">arrow_forward</span>
                </Link>
                <div className="payment-icons">
                  <span>VISA</span>
                  <span>MC</span>
                  <span>PP</span>
                </div>
                <p className="secure-payment">
                  <span className="material-icons">lock</span>
                  Pagament 100% segur.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div>
            <h4>Sobre GameStore</h4>
            <p>La teva botiga de confiança per a videojocs, consoles i accessoris d'última generació. Portem el joc al següent nivell.</p>
          </div>
          <div>
            <h4>Ajuda</h4>
            <ul>
              <li><Link to="/contact">Contacte</Link></li>
              <li><Link to="/shipping">Enviaments</Link></li>
              <li><Link to="/returns">Devolucions</Link></li>
            </ul>
          </div>
          <div>
            <h4>Segueix-nos</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">TW</a>
              <a href="#" className="social-icon">IG</a>
              <a href="#" className="social-icon">DC</a>
            </div>
          </div>
        </div>
        <div className="copyright">
          © 2023 GameStore S.L. Tots els drets reservats.
        </div>
      </footer>
    </>
  );
};

export default ShoppingCart;