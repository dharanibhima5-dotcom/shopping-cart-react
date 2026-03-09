import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      rating: 4.5,
      image: "https://sell.gameloot.in/wp-content/uploads/sites/4/2023/05/acer-Aspire-packshot-laptop.jpg"
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      rating: 4,
      image: "https://png.pngtree.com/png-vector/20250307/ourmid/pngtree-latest-model-mobile-phone-png-image_15739741.png"
    },
    {
      id: 3,
      name: "Headphones",
      price: 2000,
      rating: 4.2,
      image: "https://m.media-amazon.com/images/I/61RahTQtAqL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      id: 4,
      name: "SmartWatch",
      price: 3000,
      rating: 4.1,
      image: "https://shop.timexindia.com/cdn/shop/files/TWTXW803T_3_500x.jpg?v=1745232872"
    },
    {
      id: 5,
      name: "Camera",
      price: 4000,
      rating: 4.3,
      image: "https://t3.ftcdn.net/jpg/00/52/45/32/360_F_52453293_qGCRFdf6nEkCLjBuRIHQIQMOOaYmgNpN.jpg"
    }
  ];

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {

    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const toggleWishlist = (product) => {

    const exist = wishlist.find((item) => item.id === product.id);

    if (exist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <header className="header">
        <h1>🛒 React Smart Shopping Cart</h1>

        <div className="icons">

          <div className="cartIcon">
            🛍 Cart <span>{cart.length}</span>
          </div>

          <div className="wishlistIcon">
            ❤️ Wishlist <span>{wishlist.length}</span>
          </div>

        </div>
      </header>

      <input
        type="text"
        placeholder="Search product..."
        className="searchBox"
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 className="sectionTitle">Products</h2>

      <div className="productContainer">

        {filteredProducts.map((item) => (

          <div className="card" key={item.id}>

            <div
              className="wishlistBtn"
              onClick={() => toggleWishlist(item)}
            >
              {wishlist.find((p) => p.id === item.id) ? "❤️" : "🤍"}
            </div>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="rating">⭐ {item.rating}</p>

            <p className="price">₹{item.price}</p>

            <button
              className="addBtn"
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

      <div className="cartSummary">

        <h2>Cart Summary</h2>

        {cart.length === 0 && <p>Cart is Empty</p>}

        {cart.map((item) => (

          <div className="cartItem" key={item.id}>

            <span>{item.name}</span>

            <span>{item.quantity}</span>

            <span>₹{item.price * item.quantity}</span>

          </div>

        ))}

        <h3>Total Price: ₹{totalPrice}</h3>

      </div>

    </div>
  );
}

export default App;