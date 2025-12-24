function ContactScreen() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Contact Us</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>Name</Text>
        <View style={styles.input}>
          <Text>{formData.name || "Enter your name"}</Text>
        </View>

        <Text style={styles.label}>Email</Text>
        <View style={styles.input}>
          <Text>{formData.email || "Enter your email"}</Text>
        </View>

        <Text style={styles.label}>Message</Text>
        <View style={[styles.input, { height: 100 }]}>
          <Text>{formData.message || "Enter your message"}</Text>
        </View>

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.btnText}>Send Message</Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📞 Phone</Text>
          <Text>+1-800-123-4567</Text>
          <Text style={[styles.infoTitle, { marginTop: 15 }]}>📧 Email</Text>
          <Text>support@shop.com</Text>
        </View>
      </View>
    </ScrollView>
  );
}

export default ContactScreen;
