import { useState } from "react";
import { FlatList } from "react-native";
import { View } from "react-native";
import { Text, TouchableOpacity } from "react-native";

function CartScreen({ route, navigation }) {
  const [cartItems, setCartItems] = useState(
    route?.params?.product ? [route.params.product] : []
  );

  const handleAddProduct = (product) => {
    setCartItems([...cartItems, product]);
  };

  const handleRemoveProduct = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = parseInt(item.price.replace("$", ""));
    return sum + price;
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    alert(`Order confirmed! Total: $${totalPrice}\nThank you for shopping!`);
    setCartItems([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Shopping Cart</Text>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyCart}>
          <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => navigation.navigate("Categories")}
          >
            <Text style={styles.btnText}>Continue Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item, index }) => (
              <View style={styles.cartItem}>
                <View style={styles.cartItemContent}>
                  <Text style={styles.cartItemImage}>{item.image}</Text>
                  <View style={styles.cartItemInfo}>
                    <Text style={styles.cartItemName}>{item.name}</Text>
                    <Text style={styles.cartItemPrice}>{item.price}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => handleRemoveProduct(item.id)}
                >
                  <Text style={styles.removeBtnText}>✕</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.totalSection}>
            <Text style={styles.totalLabel}>Total Price:</Text>
            <Text style={styles.totalPrice}>${totalPrice}</Text>
          </View>

          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.btnText}>Confirm Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={() => navigation.navigate("Categories")}
          >
            <Text style={styles.btnText}>Continue Shopping</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
