import { createContext, useState } from "react";
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item._id === product._id
    );
    // IF PRODUCT ALREADY EXISTS
    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item._id === product._id ? {...item,quantity: item.quantity + 1, }: item );
      setCart(updatedCart);
    } else {
      // NEW PRODUCT
      setCart([
        ...cart,
        {...product,quantity: 1, },
      ]);

    }
  };
  // INCREASE QTY
  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item._id === id ? {...item,quantity: item.quantity + 1,} : item
    );
    setCart(updatedCart);
  };

  // DECREASE QTY
  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) =>item._id === id ? {...item, quantity: item.quantity - 1,} : item).filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  // REMOVE ITEM
  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => item._id !== id
    );
    setCart(updatedCart);
  };

  // CLEAR CART
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};