import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CardElement, useStripe, useElements, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCart } from '../context/CartContext';
import './CheckoutPayment.css';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const { cartItems, getTotalItems, getSubtotal, clearCart } = useCart();
  const stripe = useStripe();
  const elements = useElements();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const subtotal = getSubtotal();
  const shipping = cartItems.length === 0 ? 0 : 5.00;
  const total = subtotal + shipping;
  const itemCount = getTotalItems();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setProcessing(true);

    if (!stripe || !elements) {
      setError('Stripe no se ha cargado correctamente.');
      setProcessing(false);
      return;
    }

    try {
      const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4242';
      const response = await fetch(`${apiBaseUrl}/api/stripe/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, currency: 'EUR' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Error al crear el pago');

      const cardElement = elements.getElement(CardElement);
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: { card: cardElement },
      });

      if (stripeError) {
        setError(stripeError.message);
      } else if (paymentIntent.status === 'succeeded') {
        alert('¡Pagament completat amb èxit!');
        clearCart();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="checkout-forms">
        <section className="form-section">
          <h2><span className="material-icons">person</span> DADES PERSONALS</h2>
          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="fullName">Nom Complet</label>
              <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Joan Garcia" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="joan@exemple.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Telèfon</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+34 600 000 000" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="address">Adreça</label>
              <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} placeholder="Carrer Major, 12, 1r 2a" required />
            </div>
          </div>
        </section>

        <section className="form-section">
          <h2><span className="material-icons">credit_card</span> DADES DE PAGAMENT</h2>
          <div className="payment-method">
            <div className="card-input">
              <div className="card-header">
                <span>Targeta de crèdit o dèbit</span>
                <div><span className="material-icons">payment</span><span className="material-icons">account_balance_wallet</span></div>
              </div>
              <CardElement options={{ hidePostalCode: true }} />
            </div>
            <p className="secure-note">
              <span className="material-icons">lock</span>
              Els pagaments són processats de forma segura per Stripe.
            </p>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="confirm-payment-btn" disabled={processing || itemCount === 0}>
              <span className="material-icons">check_circle</span>
              {processing ? 'PROCESSANT...' : 'CONFIRMAR PAGAMENT'}
            </button>
          </div>
        </section>
      </div>
    </form>
  );
};

const CheckoutPayment = () => {
  const { cartItems } = useCart();
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = cartItems.length === 0 ? 0 : 5.00;
  const total = subtotal + shipping;

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="material-icons logo-icon">sports_esports</span>
            <span className="logo-text">GameStore</span>
          </div>
          <nav className="nav-links">
            <Link to="/" className="nav-link">Inici</Link>
            <Link to="/cart" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span className="material-icons">shopping_cart</span> Carret <span className="cart-badge">{itemCount}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="checkout-main">
        <div className="container">
          <h1 className="checkout-title">FINALITZAR COMPRA</h1>
          <div className="checkout-layout">
            <Elements stripe={stripePromise}>
              <CheckoutForm />
            </Elements>

            <div className="order-summary">
              <div className="summary-box">
                <h2><span className="material-icons">shopping_bag</span> RESUM COMANDA</h2>
                {itemCount === 0 ? (
                  <div className="empty-cart-message-checkout">
                    <p>El carret està buit.</p>
                    <Link to="/catalog" className="continue-shopping-link">Continuar comprant</Link>
                  </div>
                ) : (
                  <>
                    <ul className="order-items">
                      {cartItems.map((item) => (
                        <li key={item.id} className="order-item">
                          <div className="item-image"><img src={item.image} alt={item.name} /></div>
                          <div className="item-info">
                            <h3><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                            <p>{item.platform}</p>
                          </div>
                          <div className="item-qty-price">
                            <span className="item-qty">Qty {item.quantity}</span>
                            <span className="item-price">{(item.price * item.quantity).toFixed(2)}€</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="summary-details">
                      <div className="summary-line"><span>{itemCount} articles</span></div>
                      <div className="summary-line"><span>Subtotal</span><span>{subtotal.toFixed(2)}€</span></div>
                      <div className="summary-line"><span>Enviament</span><span>{shipping.toFixed(2)}€</span></div>
                      <div className="summary-total"><span>TOTAL</span><span>{total.toFixed(2)}€</span></div>
                    </div>
                  </>
                )}
              </div>
              <div className="secure-badge"><span className="material-icons">verified_user</span> Pagament 100% Segur i Encriptat</div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer"><div className="container"><p className="text-center">© 2023 GameStore. Tots els drets reservats.</p></div></footer>
    </>
  );
};

export default CheckoutPayment;