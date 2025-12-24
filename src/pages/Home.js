import { FlatList, ScrollView, Text, View } from "react-native";

function HomeScreen({ navigation }) {
  const featuredProducts = [
    { id: "1", name: "Laptop", price: "$999", image: "💻" },
    { id: "2", name: "Phone", price: "$599", image: "📱" },
    { id: "3", name: "Headphones", price: "$199", image: "🎧" },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Welcome to Shop</Text>
      </View>
      <Text style={styles.sectionTitle}>Featured Products</Text>
      <FlatList
        scrollEnabled={false}
        data={featuredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Text style={styles.productImage}>{item.image}</Text>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>{item.price}</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() =>
                navigation.navigate("Categories", { product: item })
              }
            >
              <Text style={styles.btnText}>View</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </ScrollView>
  );
}

export default HomeScreen;
