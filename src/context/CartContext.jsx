import React, { createContext, useState, useEffect, useContext } from 'react';
import { getStorageItem, setStorageItem } from '../utils/helpers';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => getStorageItem('dressger_cart', []));

  // Sync to localStorage
  useEffect(() => {
    setStorageItem('dressger_cart', cartItems);
  }, [cartItems]);

  // Add item to cart
  const addToCart = (product, selectedSize, selectedColor, quantity = 1) => {
    if (!selectedSize || !selectedColor) {
      toast.warning('Please select a size and color.');
      return;
    }

    setCartItems((prevItems) => {
      // Find matching item by ID, size, and color
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.size === selectedSize &&
          item.color === selectedColor
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
        
        if (newQuantity > product.stock) {
          toast.warning(`Cannot add more items. Only ${product.stock} left in stock.`);
          return prevItems;
        }

        updatedItems[existingItemIndex].quantity = newQuantity;
        toast.success(`Updated ${product.title} quantity in cart.`);
        return updatedItems;
      } else {
        if (quantity > product.stock) {
          toast.warning(`Cannot add. Only ${product.stock} items left in stock.`);
          return prevItems;
        }

        toast.success(`Added ${product.title} to cart.`);
        return [
          ...prevItems,
          {
            id: product.id,
            title: product.title,
            price: product.discountPrice || product.price,
            originalPrice: product.price,
            image: product.images[0],
            size: selectedSize,
            color: selectedColor,
            quantity,
            stock: product.stock,
          },
        ];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (id, size, color) => {
    setCartItems((prevItems) => {
      const updated = prevItems.filter(
        (item) => !(item.id === id && item.size === size && item.color === color)
      );
      toast.info('Item removed from cart.');
      return updated;
    });
  };

  // Update quantity of a cart item
  const updateQuantity = (id, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, size, color);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id && item.size === size && item.color === color) {
          if (quantity > item.stock) {
            toast.warning(`Only ${item.stock} items left in stock.`);
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Derived state
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
