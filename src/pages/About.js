import { ScrollView, Text, View } from "react-native";

function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>About Us</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Our Story</Text>
        <Text style={styles.description}>
          We are a leading online store providing high-quality products at
          affordable prices. Our mission is to make shopping easy and enjoyable
          for everyone.
        </Text>

        <Text style={[styles.title, { marginTop: 20 }]}>Why Choose Us?</Text>
        <Text style={styles.description}>
          ✓ Fast Delivery{"\n"}✓ 100% Original Products{"\n"}✓ 24/7 Customer
          Support{"\n"}✓ Easy Returns
        </Text>

        <Text style={[styles.title, { marginTop: 20 }]}>Contact Info</Text>
        <Text style={styles.description}>
          Email: info@shop.com{"\n"}
          Phone: +1-800-123-4567{"\n"}
          Address: 123 Main St, City, Country
        </Text>
      </View>
    </ScrollView>
  );
}

export default AboutScreen;
