// src/components/ProductCard.js
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useInfoContext } from "../context/InfoContext";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

const { width } = Dimensions.get("window");

export default function ProductCard({ item }) {
  const { addToCart, cart, updateQuantity, removeFromCart } = useInfoContext();
  const { t, lang } = useLanguage();
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedGram, setSelectedGram] = useState(
    item?.options?.[0]?.gram || "250g"
  );
  const [price, setPrice] = useState(item?.options?.[0]?.price || item.price);

  const isDark = theme === "dark";

  // Savatda ushbu mahsulot bormi?
  const existingItem = cart.find(
    (c) => c.id === item.id && c.gram === selectedGram
  );

  const handleAddToCart = () => {
    addToCart({ ...item, gram: selectedGram, price });
    setModalVisible(false);
  };

  const handleGramChange = (gram) => {
    const opt = item.options?.find((o) => o.gram === gram);
    setSelectedGram(gram);
    setPrice(opt?.price || item.price);
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      updateQuantity(
        existingItem.id,
        existingItem.gram,
        existingItem.quantity + 1
      );
    } else {
      if (existingItem.quantity > 1) {
        updateQuantity(
          existingItem.id,
          existingItem.gram,
          existingItem.quantity - 1
        );
      } else {
        removeFromCart(existingItem.id, existingItem.gram);
      }
    }
  };

  return (
    <>
      {/* CARD */}
      <TouchableOpacity
        style={[styles.card, isDark && styles.cardDark]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <View style={styles.imageContainer}>
          <Image source={item.img} style={styles.image} resizeMode="cover" />
          {item.isNew && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
        </View>

        <View style={styles.cardContent}>
          <View style={styles.infoSection}>
            <Text
              style={[styles.title, isDark && styles.textDark]}
              numberOfLines={2}
            >
              {lang === "uz" ? item.name_uz : item.name_ru}
            </Text>
            <Text style={styles.gramText}>{selectedGram || "300g"}</Text>
            <Text style={styles.price}>{price?.toLocaleString()} so'm</Text>
          </View>

          {/* Add to Cart / Quantity buttons */}
          {!existingItem ? (
            <TouchableOpacity
              style={styles.addButton}
              onPress={(e) => {
                e.stopPropagation();
                addToCart({ ...item, gram: selectedGram, price });
              }}
            >
              <Ionicons name="add" size={16} color="#22c55e" />
              <Text style={styles.addButtonText}>{t("addCart")}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange("decrease")}
              >
                <Ionicons name="remove" size={18} color="white" />
              </TouchableOpacity>

              <Text style={[styles.quantityText, isDark && styles.textDark]}>
                {existingItem.quantity} ta
              </Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange("increase")}
              >
                <Ionicons name="add" size={18} color="white" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setModalVisible(false)}
          />

          <View
            style={[styles.modalContent, isDark && styles.modalContentDark]}
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Close Button */}
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons
                  name="close"
                  size={28}
                  color={isDark ? "#fff" : "#000"}
                />
              </TouchableOpacity>

              {/* Main Image */}
              <Image
                source={item.img}
                style={styles.modalImage}
                resizeMode="cover"
              />

              {/* Product Info */}
              <View style={styles.modalInfo}>
                <Text style={[styles.modalTitle, isDark && styles.textDark]}>
                  {lang === "uz" ? item.name_uz : item.name_ru}
                </Text>

                {/* Secondary Image */}
                {item.imgs && (
                  <Image
                    source={item.imgs}
                    style={styles.secondaryImage}
                    resizeMode="cover"
                  />
                )}

                {/* Gram Selection */}
                {item.options?.length > 0 && (
                  <View style={styles.gramContainer}>
                    {item.options.map((opt) => (
                      <TouchableOpacity
                        key={opt.key}
                        style={[
                          styles.gramButton,
                          selectedGram === opt.gram && styles.gramButtonActive,
                        ]}
                        onPress={() => handleGramChange(opt.gram)}
                      >
                        <Text
                          style={[
                            styles.gramButtonText,
                            selectedGram === opt.gram &&
                              styles.gramButtonTextActive,
                          ]}
                        >
                          {opt.gram}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* Price and Action */}
                <View style={styles.modalFooter}>
                  <Text style={styles.modalPrice}>
                    {price?.toLocaleString()} so'm
                  </Text>

                  {!existingItem ? (
                    <TouchableOpacity
                      style={styles.modalAddButton}
                      onPress={handleAddToCart}
                    >
                      <Ionicons name="cart" size={20} color="white" />
                      <Text style={styles.modalAddButtonText}>
                        {t("addToCart")}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.modalQuantityContainer}>
                      <TouchableOpacity
                        style={styles.modalQuantityButton}
                        onPress={() => handleQuantityChange("decrease")}
                      >
                        <Ionicons name="remove" size={20} color="white" />
                      </TouchableOpacity>

                      <Text style={styles.modalQuantityText}>
                        {existingItem.quantity}
                      </Text>

                      <TouchableOpacity
                        style={styles.modalQuantityButton}
                        onPress={() => handleQuantityChange("increase")}
                      >
                        <Ionicons name="add" size={20} color="white" />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // Card Styles
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 10,
    marginBottom: 15,
    width: (width - 48) / 2,
  },
  cardDark: {
    backgroundColor: "#1f2937",
  },
  imageContainer: {
    position: "relative",
    borderRadius: 12,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 12,
  },
  newBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "#22c55e",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  newBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  cardContent: {
    paddingTop: 12,
  },
  infoSection: {
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
    marginBottom: 4,
  },
  textDark: {
    color: "#fff",
  },
  gramText: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#22c55e",
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#22c55e",
    borderRadius: 8,
    paddingVertical: 8,
    gap: 4,
  },
  addButtonText: {
    color: "#22c55e",
    fontSize: 14,
    fontWeight: "600",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#d1fae5",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  quantityButton: {
    backgroundColor: "#22c55e",
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingBottom: 20,
  },
  modalContentDark: {
    backgroundColor: "#1f2937",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  modalImage: {
    width: "100%",
    height: 300,
  },
  modalInfo: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 16,
  },
  secondaryImage: {
    width: "100%",
    height: 130,
    borderRadius: 12,
    marginBottom: 16,
  },
  gramContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  gramButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
  },
  gramButtonActive: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  gramButtonText: {
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
  gramButtonTextActive: {
    color: "#fff",
  },
  modalFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  modalPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#22c55e",
  },
  modalAddButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#22c55e",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  modalAddButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  modalQuantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  modalQuantityButton: {
    backgroundColor: "#22c55e",
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  modalQuantityText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    minWidth: 30,
    textAlign: "center",
  },
});
