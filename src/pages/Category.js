// src/screens/CategoriesScreen.js
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "../context/LanguageContext";
import ProductCard from "../components/ProjectCard";
import { data } from "../data/products";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Categories() {
  const { lang, t } = useLanguage();

  const [selectedCats, setSelectedCats] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const pageSize = 12;

  // ===== Filtrlash logikasi =====
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchCategory =
        selectedCats.length === 0 || selectedCats.includes(item.category);
      const matchSearch =
        item.name_uz?.toLowerCase().includes(search.toLowerCase()) ||
        item.name_ru?.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCats, search]);

  // ===== Pagination =====
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = filteredData.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(filteredData.length / pageSize);

  // ===== Category toggle =====
  const handleCategoryChange = (cat) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  // ===== Search handler =====
  const handleSearch = (text) => {
    setSearch(text);
    setCurrentPage(1);
  };

  // ===== Refresh handler =====
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // ===== Load more =====
  const loadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  // ===== Render product item =====
  const renderItem = ({ item }) => <ProductCard item={item} />;

  // ===== Render empty =====
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={64} color="#9ca3af" />
      <Text style={styles.emptyText}>
        {t("noProductsFound") || "Mahsulot topilmadi"}
      </Text>
    </View>
  );

  // ===== Render category chip =====
  const renderCategory = (cat) => {
    const isSelected = selectedCats.includes(cat);
    return (
      <TouchableOpacity
        key={cat}
        style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
        onPress={() => handleCategoryChange(cat)}
      >
        <Text
          style={[
            styles.categoryChipText,
            isSelected && styles.categoryChipTextActive,
          ]}
        >
          {cat}
        </Text>
      </TouchableOpacity>
    );
  };

  // ===== Render pagination =====
  const renderPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <View style={styles.paginationContainer}>
        <TouchableOpacity
          style={[
            styles.paginationButton,
            currentPage === 1 && styles.paginationButtonDisabled,
          ]}
          onPress={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
        >
          <Ionicons
            name="chevron-back"
            size={20}
            color={currentPage === 1 ? "#9ca3af" : "#22c55e"}
          />
        </TouchableOpacity>

        <View style={styles.paginationInfo}>
          <Text style={styles.paginationText}>
            {currentPage} / {totalPages}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.paginationButton,
            currentPage === totalPages && styles.paginationButtonDisabled,
          ]}
          onPress={() =>
            setCurrentPage((prev) => Math.min(totalPages, prev + 1))
          }
          disabled={currentPage === totalPages}
        >
          <Ionicons
            name="chevron-forward"
            size={20}
            color={currentPage === totalPages ? "#9ca3af" : "#22c55e"}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#9ca3af" />
          <TextInput
            style={styles.searchInput}
            placeholder={t("searchProducts") || "Mahsulotni qidirish..."}
            placeholderTextColor="#9ca3af"
            value={search}
            onChangeText={handleSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Product Grid */}
      <FlatList
        data={currentData}
        renderItem={renderItem}
        keyExtractor={(item) => item.key.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        refreshing={refreshing}
        onRefresh={onRefresh}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderPagination}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  containerDark: {
    backgroundColor: "#111827",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchContainerDark: {
    backgroundColor: "#1f2937",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  textDark: {
    color: "#fff",
  },

  // Category Styles
  categoryContainer: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  categoryList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginRight: 8,
  },
  categoryChipDark: {
    backgroundColor: "#1f2937",
    borderColor: "#374151",
  },
  categoryChipActive: {
    backgroundColor: "#22c55e",
    borderColor: "#22c55e",
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000",
  },
  categoryChipTextActive: {
    color: "#fff",
  },

  // Results Styles
  resultsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  resultsText: {
    fontSize: 14,
    color: "#6b7280",
  },
  clearText: {
    fontSize: 14,
    color: "#22c55e",
    fontWeight: "600",
  },

  // List Styles
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 8,
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: "#6b7280",
  },

  // Pagination Styles
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    gap: 16,
  },
  paginationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    justifyContent: "center",
    alignItems: "center",
  },
  paginationButtonDisabled: {
    opacity: 0.5,
  },
  paginationInfo: {
    minWidth: 60,
    alignItems: "center",
  },
  paginationText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
});
