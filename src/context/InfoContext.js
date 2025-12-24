import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const InfoContext = createContext();

export const InfoProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // 🔄 AsyncStorage'dan savatni o‘qish
  useEffect(() => {
    const loadCart = async () => {
      try {
        const saved = await AsyncStorage.getItem("cart");
        if (saved) {
          setCart(JSON.parse(saved));
        }
      } catch (error) {
        console.log("Cart load error:", error);
      }
    };

    loadCart();
  }, []);

  // 💾 AsyncStorage bilan sinxronlash
  useEffect(() => {
    const saveCart = async () => {
      try {
        await AsyncStorage.setItem("cart", JSON.stringify(cart));
      } catch (error) {
        console.log("Cart save error:", error);
      }
    };

    saveCart();
  }, [cart]);

  // 🟢 Mahsulot qo‘shish
  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((i) => i.id === item.id && i.gram === item.gram);

      if (exist) {
        return prev.map((i) =>
          i.id === item.id && i.gram === item.gram
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // 🔵 Quantity o‘zgartirish
  const updateQuantity = (id, gram, newQty) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.gram === gram ? { ...i, quantity: newQty } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  // 🔴 Mahsulotni o‘chirish
  const removeFromCart = (id, gram) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.gram === gram)));
  };

  // 🧹 Savatni tozalash
  const clearCart = async () => {
    setCart([]);
    await AsyncStorage.removeItem("cart");
  };

  // 💰 Jami summa
  const totalPrice = cart.reduce(
    (sum, i) => sum + i.price * (i.quantity || 1),
    0
  );

  return (
    <InfoContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalPrice,
      }}
    >
      {children}
    </InfoContext.Provider>
  );
};

export const useInfoContext = () => useContext(InfoContext);
