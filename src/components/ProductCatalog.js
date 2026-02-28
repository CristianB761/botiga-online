import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchProducts } from '../services/productsService';
import './ProductCatalog.css';

const categories = ['Tots', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'PC'];

const ProductCatalog = () => {
  const [activeCategory, setActiveCategory] = useState('Tots');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, getTotalItems } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError('Error al cargar los productos. Intenta de nuevo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleAddToCart = (product) => addToCart(product, 1);

  const filteredProducts = activeCategory === 'Tots'
    ? products
    : products.filter(p => p.category === activeCategory);

  if (loading) return <Cargando />;
  if (error) return <Error mensaje={error} />;

  return (
    <>
      <Header cartCount={getTotalItems()} />
      <main className="catalog-main">
        <div className="container">
          <div className="catalog-header">
            <h1 className="catalog-title">CATÀLEG DE PRODUCTES</h1>
            <p className="catalog-subtitle">
              Explora la nostra col·lecció dels millors títols, clàssics i novetats per a totes les plataformes.
            </p>
            <div className="title-underline"></div>
          </div>

          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  {product.discount && <span className="discount-badge">-{product.discount}%</span>}
                  {product.isNew && <span className="new-badge">NOU</span>}
                  <img src={product.image} alt={product.name} className="product-image" />
                  <div className="image-overlay"></div>
                  <Link to={`/product/${product.id}`} className="details-button">
                    <span className="material-icons">visibility</span> Veure Detalls
                  </Link>
                </div>
                <div className="product-info">
                  <div className="product-meta">
                    <span className="product-category">{product.category}</span>
                    <div className="product-rating">
                      {[...Array(5)].map((_, i) => {
                        const starValue = i + 1;
                        if (product.rating >= starValue) return <span key={i} className="material-icons star-filled">star</span>;
                        if (product.rating >= starValue - 0.5) return <span key={i} className="material-icons star-half">star_half</span>;
                        return <span key={i} className="material-icons star-empty">star</span>;
                      })}
                    </div>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-footer">
                    <div className="product-price">
                      {product.originalPrice && <span className="original-price">{product.originalPrice}€</span>}
                      <span className="current-price">{product.price}€</span>
                    </div>
                    <button className="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
                      <span className="material-icons">add_shopping_cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

const Cargando = () => (
  <>
    <Header cartCount={0} />
    <main className="catalog-main"><div className="container loading-spinner">Carregant productes...</div></main>
    <Footer />
  </>
);

const Error = ({ mensaje }) => (
  <>
    <Header cartCount={0} />
    <main className="catalog-main"><div className="container error-message">{mensaje}</div></main>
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
        <Link to="/" className="nav-link" style={{ color: 'var(--primary)' }}>Inici</Link>
        <Link to="/catalog" className="nav-link">Catàleg</Link>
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

export default ProductCatalog;