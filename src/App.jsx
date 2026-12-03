
import { useEffect, useState } from "react";
import "./index.css";

import hero from "./assets/logo-hero.png";

import blackCrewFront from "./items/blackcrewfront.png";
import blackCrewBack from "./items/blackcrewback.png";
import blackHatFront from "./items/blackhatfront.png";
import blackHatBack from "./items/blackhatback.png";
import blackHoodieFront from "./items/blackhoodiefront.png";
import blackHoodieBack from "./items/blackhoodieback.png";
import blueHatFront from "./items/bluehatfront.png";
import blueHatBack from "./items/bluehatback.png";
import brownHoodieFront from "./items/brownhoodiefront.png";
import brownHoodieBack from "./items/brownhoodieback.png";
import greenHatFront from "./items/greenhatfront.png";
import greenHatBack from "./items/greenhatback.png";
import redHatFront from "./items/redhatfront.png";
import redHatBack from "./items/redhatback.png";
import redHoodieFront from "./items/redhoodiefront.png";
import redHoodieBack from "./items/redhoodieback.png";

const products = [
  { id: 1, name: "Black Hoodie", category: "Hoodies", price: 40, front: blackHoodieFront, back: blackHoodieBack },
  { id: 2, name: "Red Hoodie", category: "Hoodies", price: 40, front: redHoodieFront, back: redHoodieBack },
  { id: 3, name: "Brown Hoodie", category: "Hoodies", price: 40, front: brownHoodieFront, back: brownHoodieBack },
  { id: 4, name: "Black Crewneck", category: "Crewnecks", price: 40, front: blackCrewFront, back: blackCrewBack },
  { id: 5, name: "Black Hat", category: "Hats", price: 30, front: blackHatFront, back: blackHatBack },
  { id: 6, name: "Red Hat", category: "Hats", price: 30, front: redHatFront, back: redHatBack },
  { id: 7, name: "Green Hat", category: "Hats", price: 30, front: greenHatFront, back: greenHatBack },
  { id: 8, name: "Blue Hat", category: "Hats", price: 30, front: blueHatFront, back: blueHatBack },
];

const sizes = ["S", "M", "L", "XL"];

function App() {
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showBack, setShowBack] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("layl-cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountMode, setAccountMode] = useState("login");
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("layl-demo-account")) || null;
    } catch {
      return null;
    }
  });

  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");

  useEffect(() => {
    localStorage.setItem("layl-cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product, size) {
    const cartId = `${product.id}-${size}`;

    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.cartId === cartId
      );

      if (existing) {
        return currentCart.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        {
          cartId,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.front,
          size,
          quantity: 1,
        },
      ];
    });

    setSelectedProduct(null);
    setCartOpen(true);
  }

  function updateQuantity(cartId, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(cartId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.cartId !== cartId)
    );
  }

  function handleAccountSubmit(event) {
    event.preventDefault();

    const newAccount = {
      name:
        accountMode === "create"
          ? accountName
          : accountEmail.split("@")[0],
      email: accountEmail,
    };

    setAccount(newAccount);
    localStorage.setItem(
      "layl-demo-account",
      JSON.stringify(newAccount)
    );

    setAccountOpen(false);
    setAccountName("");
    setAccountEmail("");
  }

  function logOut() {
    setAccount(null);
    localStorage.removeItem("layl-demo-account");
  }

  function scrollToShop() {
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div className="layl-site">

      {/* HEADER */}
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          onClick={() => setCategory("All")}
        >
          LAYL <span>|</span> <span className="arabic">ليل</span>
        </a>

        <nav className="main-nav">
          {["All", "Hoodies", "Crewnecks", "Hats"].map((item) => (
            <button
              key={item}
              className={
                category === item ? "nav-link active" : "nav-link"
              }
              onClick={() => {
                setCategory(item);
                scrollToShop();
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          {account ? (
            <>
              <button
                className="header-text"
                onClick={() => setAccountOpen(true)}
              >
                MY ACCOUNT
              </button>

              <button className="header-text" onClick={logOut}>
                LOG OUT
              </button>
            </>
          ) : (
            <>
              <button
                className="header-text"
                onClick={() => {
                  setAccountMode("login");
                  setAccountOpen(true);
                }}
              >
                LOG IN
              </button>

              <button
                className="header-text"
                onClick={() => {
                  setAccountMode("create");
                  setAccountOpen(true);
                }}
              >
                CREATE ACCOUNT
              </button>
            </>
          )}

          <button
            className="bag-button"
            onClick={() => setCartOpen(true)}
          >
            BAG ({cartCount})
          </button>
        </div>
      </header>

      <main>

        {/* HOMEPAGE BANNER */}
        <section
          className="hero"
          id="home"
          style={{ backgroundImage: `url(${hero})` }}
        >
          <button className="hero-button" onClick={scrollToShop}>
            SHOP THE COLLECTION
          </button>
        </section>

        {/* BRAND INTRODUCTION */}
        <section className="intro-section">
          <p className="eyebrow">OUR STORY</p>

          <h2>ROOTED IN CULTURE. MADE FOR EVERYDAY.</h2>

          <p>
            Inspired by the streets, spirit, and heritage of Egypt,
            LAYL brings cultural roots into modern streetwear.
            Designed for everyone, created for everyday wear,
            and made to express individuality.
          </p>
        </section>

        {/* SHOP */}
        <section className="shop-section" id="shop">
          <div className="shop-heading">
            <div>
              <p className="eyebrow">THE LAYL COLLECTION</p>
              <h2>
                {category === "All"
                  ? "SHOP ALL"
                  : category.toUpperCase()}
              </h2>
            </div>

            <p className="product-count">
              {filteredProducts.length} PRODUCTS
            </p>
          </div>

          <div className="category-row">
            {["All", "Hoodies", "Crewnecks", "Hats"].map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-button chosen"
                    : "category-button"
                }
                onClick={() => setCategory(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <button
                className="product-card"
                key={product.id}
                onClick={() => {
                  setSelectedProduct(product);
                  setShowBack(false);
                  setSelectedSize("M");
                }}
              >
                <div className="product-image-wrap">
                  <img src={product.front} alt={product.name} />
                  <span className="quick-view">VIEW PRODUCT</span>
                </div>

                <div className="product-info">
                  <span>{product.name}</span>
                  <span>${product.price}.00</span>
                </div>

                <p className="product-category">
                  {product.category}
                </p>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-brand">
          LAYL <span>ليل</span>
        </div>

        <p>FROM THE STREETS OF EGYPT</p>
        <p className="footer-small">
          CULTURE · HERITAGE · STREETWEAR
        </p>

        <p className="copyright">
          © 2026 LAYL. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="modal-image">
              <img
                src={
                  showBack
                    ? selectedProduct.back
                    : selectedProduct.front
                }
                alt={selectedProduct.name}
              />

              <div className="image-switch">
                <button
                  className={!showBack ? "selected" : ""}
                  onClick={() => setShowBack(false)}
                >
                  FRONT
                </button>

                <button
                  className={showBack ? "selected" : ""}
                  onClick={() => setShowBack(true)}
                >
                  BACK
                </button>
              </div>
            </div>

            <div className="modal-details">
              <p className="eyebrow">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>
              <p className="modal-price">
                ${selectedProduct.price}.00
              </p>

              <p className="description">
                A LAYL essential, inspired by Egyptian culture
                and modern streetwear.
              </p>

              <p className="size-label">SELECT SIZE</p>

              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={
                      selectedSize === size
                        ? "size-button selected"
                        : "size-button"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                className="black-button"
                onClick={() =>
                  addToCart(selectedProduct, selectedSize)
                }
              >
                ADD TO BAG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SHOPPING BAG */}
      {cartOpen && (
        <div
          className="overlay cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-heading">
              <h2>YOUR BAG ({cartCount})</h2>

              <button
                className="close-button"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-message">
                Your bag is currently empty.
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.cartId}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p>Size: {item.size}</p>
                        <p>${item.price}.00</p>

                        <div className="quantity-controls">
                          <button
                            onClick={() =>
                              updateQuantity(item.cartId, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.cartId, 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-button"
                          onClick={() => removeFromCart(item.cartId)}
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-bottom">
                  <div className="subtotal">
                    <span>SUBTOTAL</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>

                  <p>
                    Shipping and taxes calculated at checkout.
                  </p>

                  <button
                    className="black-button"
                    onClick={() =>
                      alert(
                        "Online checkout will be connected in a later step."
                      )
                    }
                  >
                    CHECKOUT
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* LOGIN AND CREATE ACCOUNT */}
      {accountOpen && (
        <div
          className="overlay"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="account-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setAccountOpen(false)}
            >
              ×
            </button>

            {account ? (
              <>
                <p className="eyebrow">YOUR LAYL ACCOUNT</p>
                <h2>WELCOME, {account.name.toUpperCase()}</h2>
                <p>{account.email}</p>

                <button className="black-button" onClick={logOut}>
                  LOG OUT
                </button>
              </>
            ) : (
              <>
                <p className="eyebrow">WELCOME TO LAYL</p>

                <h2>
                  {accountMode === "create"
                    ? "CREATE ACCOUNT"
                    : "LOG IN"}
                </h2>

                <form onSubmit={handleAccountSubmit}>
                  {accountMode === "create" && (
                    <input
                      type="text"
                      placeholder="Your name"
                      value={accountName}
                      onChange={(event) =>
                        setAccountName(event.target.value)
                      }
                      required
                    />
                  )}

                  <input
                    type="email"
                    placeholder="Email address"
                    value={accountEmail}
                    onChange={(event) =>
                      setAccountEmail(event.target.value)
                    }
                    required
                  />

                  <button className="black-button" type="submit">
                    {accountMode === "create"
                      ? "CREATE ACCOUNT"
                      : "CONTINUE"}
                  </button>
                </form>

                <p className="switch-account">
                  {accountMode === "create"
                    ? "Already have an account?"
                    : "New to LAYL?"}

                  <button
                    onClick={() =>
                      setAccountMode(
                        accountMode === "create" ? "login" : "create"
                      )
                    }
                  >
                    {accountMode === "create"
                      ? "LOG IN"
                      : "CREATE ACCOUNT"}
                  </button>
                </p>

                <p className="demo-note">
                  Account preview only. Secure customer login
                  will be connected in a later step.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
