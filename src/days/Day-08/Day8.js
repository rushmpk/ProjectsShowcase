
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    alt: "Wireless Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    alt: "Smart Watch",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 2999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    alt: "Sneakers",
  },
  {
    id: 4,
    name: "Backpack",
    price: 1499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    alt: "Backpack",
  },
];

const formatPrice = (price) =>
  price.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

function ProductCard({ product, onAdd }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-slate-800 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-cyan-950/50">
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-white">{product.name}</h3>
        <p className="mt-2 text-lg font-semibold text-cyan-400">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          onClick={() => onAdd(product)}
          className="mt-4 w-full rounded-lg bg-cyan-500 py-2 font-bold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
          Add to Cart +
        </button>
      </div>
    </article>
  );
}

function CartItem({ item, onChangeQuantity, onRemove }) {
  return (
    <article className="mb-3 flex items-center gap-4 rounded-xl bg-slate-800 p-4">
      <img
        src={item.image}
        alt=""
        className="h-16 w-16 rounded-lg object-cover"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-white">{item.name}</h3>
        <p className="text-cyan-400">{formatPrice(item.price)}</p>

        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeQuantity(item.id, -1)}
            aria-label={`Decrease ${item.name} quantity`}
            className="h-8 w-8 rounded bg-slate-700 text-lg transition hover:bg-slate-600"
          >
            -
          </button>

          <span className="min-w-6 text-center text-white" aria-live="polite">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => onChangeQuantity(item.id, 1)}
            aria-label={`Increase ${item.name} quantity`}
            className="h-8 w-8 rounded bg-slate-700 text-lg transition hover:bg-slate-600"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onRemove(item.id)}
        className="text-red-400 transition hover:text-red-300"
      >
        Remove
      </button>
    </article>
  );
}

function Day8() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="bg-slate-900 p-5 shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold text-cyan-400">ShopZone 🛍️</h1>

          <div
            className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
            aria-live="polite"
          >
            🛒 Cart: {totalItems}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-6">
        <section>
          <h2 className="mb-6 text-3xl font-bold">Our Products</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-6 text-3xl font-bold">Shopping Cart 🛒</h2>

          {cart.length === 0 ? (
            <p className="rounded-xl bg-slate-900 p-6 text-center text-gray-400">
              Your cart is empty. Add some products!
            </p>
          ) : (
            <div className="rounded-2xl bg-slate-900 p-5">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onChangeQuantity={changeQuantity}
                  onRemove={removeItem}
                />
              ))}

              <div className="mt-5 flex items-center justify-between border-t border-slate-700 pt-5">
                <div>
                  <p className="text-gray-400">Total Items: {totalItems}</p>
                  <h3 className="mt-2 text-2xl font-bold text-cyan-400">
                    Total: {formatPrice(totalPrice)}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => alert("Order placed successfully!")}
                  className="rounded-lg bg-green-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-green-400"
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Day8;
