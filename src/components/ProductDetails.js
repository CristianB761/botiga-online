import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProductById } from '../services/productsService';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart, getTotalItems } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        if (data) {
          setProduct(data);
          setSelectedImage(data.mainImage || data.image);
        } else {
          setError('Producte no trobat');
        }
      } catch (err) {
        setError('Error al carregar el producte');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const decreaseQuantity = () => quantity > 1 && setQuantity(quantity - 1);
  const increaseQuantity = () => setQuantity(quantity + 1);
  const handleAddToCart = () => product && addToCart(product, quantity);
  const toggleFavorite = () => setIsFavorite(prev => !prev);

  if (loading) return <CargandoDetalle />;
  if (error || !product) return <ErrorDetalle mensaje={error || 'Producte no trobat'} />;

  return (
    <>
      <Header cartCount={getTotalItems()} />
      <main className="details-main">
        <div className="container">
          <nav className="breadcrumb">
            <ol>
              <li><Link to="/">Inici</Link></li>
              <li><span className="material-icons">chevron_right</span><Link to="/catalog">Videojocs</Link></li>
              <li><span className="material-icons">chevron_right</span><span className="current">{product.name}</span></li>
            </ol>
          </nav>

          <div className="product-details-layout">
            <div className="product-images">
              <div className="main-image-container">
                <img src={selectedImage} alt={product.name} className="main-image" />
                <div className="main-image-overlay"></div>
                {product.isNew && <span className="badge-new">Novetat</span>}
              </div>
              {product.thumbnails?.length > 0 && (
                <div className="thumbnail-grid">
                  {product.thumbnails.map((thumb, i) => (
                    <button key={i} className={`thumbnail ${selectedImage === thumb ? 'active' : ''}`} onClick={() => setSelectedImage(thumb)}>
                      <img src={thumb} alt={`thumb ${i}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-info-details">
              <div className="product-tags">
                <span className="platform-tag">{product.platform}</span>
                <span className={`stock-tag ${product.stock === 'in' ? 'in-stock' : 'last-units'}`}>
                  {product.stock === 'in' ? 'En estoc' : 'Últimes unitats'}
                </span>
              </div>

              <h1 className="product-title">
                {product.fullName || product.name}
                {product.name && <span className="product-title-highlight">{product.name.split(' ').pop()}</span>}
              </h1>

              <div className="product-rating-large">
                <div className="stars">
                  {[...Array(5)].map((_, i) => {
                    const val = i + 1;
                    if (product.rating >= val) return <span key={i} className="material-icons star-filled">star</span>;
                    if (product.rating >= val - 0.5) return <span key={i} className="material-icons star-half">star_half</span>;
                    return <span key={i} className="material-icons star-empty">star</span>;
                  })}
                </div>
                <span className="review-count">({product.reviews || 0} opinions)</span>
              </div>

              <div className="price-box">
                {product.discount && <div className="price-badge">-{product.discount}%</div>}
                <div className="prices">
                  <span className="current-price-large">{product.price}€</span>
                  {product.originalPrice && <span className="original-price-large">{product.originalPrice}€</span>}
                </div>
                <p className="price-info">Impostos inclosos. Preu digital i físic.</p>
              </div>

              <div className="description">
                <p>{product.description}</p>
                {product.features?.length > 0 && (
                  <ul className="features-list">
                    {product.features.map((f, i) => (
                      <li key={i}><span className="material-icons">check_circle</span> {f}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="action-buttons">
                <div className="quantity-selector">
                  <button onClick={decreaseQuantity} className="quantity-btn"><span className="material-icons">remove</span></button>
                  <input type="text" readOnly value={quantity} className="quantity-input" />
                  <button onClick={increaseQuantity} className="quantity-btn"><span className="material-icons">add</span></button>
                </div>
                <button className="add-to-cart-large" onClick={handleAddToCart}>
                  <span className="material-icons">shopping_bag</span> Afegir al carret
                </button>
                <button className={`favorite-btn ${isFavorite ? 'favorite-active' : ''}`} onClick={toggleFavorite}>
                  <span className="material-icons">{isFavorite ? 'favorite' : 'favorite_border'}</span>
                </button>
              </div>

              <div className="shipping-info">
                <div className="info-item">
                  <div className="info-icon"><span className="material-icons">local_shipping</span></div>
                  <div><p className="info-title">Enviament Gratuït</p><p className="info-sub">En comandes +50€</p></div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><span className="material-icons">verified_user</span></div>
                  <div><p className="info-title">Garantia de 2 anys</p><p className="info-sub">Suport oficial</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

const CargandoDetalle = () => (
  <>
    <Header cartCount={0} />
    <main className="details-main"><div className="container loading-spinner">Carregant producte...</div></main>
    <Footer />
  </>
);

const ErrorDetalle = ({ mensaje }) => (
  <>
    <Header cartCount={0} />
    <main className="details-main"><div className="container error-message">{mensaje}</div></main>
    <Footer />
  </>
);

const Header = ({ cartCount }) => (
  <header className="header">
    <div className="container">
      <div className="logo">
        <span className="material-icons logo-icon">sports_esports</span>
        <span className="logo-text">GAME<span style={{ color: 'var(--primary)' }}>STORE</span></span>
      </div>
      <nav className="nav-links">
        <Link to="/" className="nav-link">Inici</Link>
        <Link to="/catalog" className="nav-link" style={{ color: 'var(--primary)' }}>Catàleg</Link>
        <Link to="/offers" className="nav-link">Ofertes</Link>
      </nav>
      <div className="header-actions">
        <Link to="/cart" className="cart-link">
          <span className="material-icons">shopping_cart</span>
          <span className="cart-badge">{cartCount}</span>
        </Link>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div>
        <div className="logo" style={{ marginBottom: '1rem' }}>
          <span className="material-icons logo-icon">sports_esports</span>
          <span className="logo-text">GAME<span style={{ color: 'var(--primary)' }}>STORE</span></span>
        </div>
        <p>© 2023 GameStore. Tots els drets reservats.</p>
      </div>
      <div className="social-icons">
        <a href="#" className="social-icon">FB</a>
        <a href="#" className="social-icon">TW</a>
      </div>
    </div>
  </footer>
);

export default ProductDetails;