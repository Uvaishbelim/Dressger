import React, { createContext, useState, useEffect, useContext } from 'react';
import { getStorageItem, setStorageItem } from '../utils/helpers';
import { toast } from 'react-toastify';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() =>
    getStorageItem('dressger_wishlist', [])
  );

  // Sync to localStorage
  useEffect(() => {
    setStorageItem('dressger_wishlist', wishlistItems);
  }, [wishlistItems]);

  // Toggle item in wishlist
  const toggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const isExist = prevItems.some((item) => item.id === product.id);

      if (isExist) {
        const filtered = prevItems.filter((item) => item.id !== product.id);
        toast.info(`Removed ${product.title} from wishlist.`);
        return filtered;
      } else {
        toast.success(`Added ${product.title} to wishlist.`);
        return [...prevItems, product];
      }
    });
  };

  // Check if item exists in wishlist
  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  // Explicit remove
  const removeFromWishlist = (productId) => {
    setWishlistItems((prevItems) => {
      const filtered = prevItems.filter((item) => item.id !== productId);
      toast.info('Item removed from wishlist.');
      return filtered;
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
