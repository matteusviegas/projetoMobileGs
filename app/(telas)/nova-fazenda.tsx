import NewFarmForm from "@/components/forms/NewFarmForm";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NewFarm = () => {
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.rootContainer}>
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <ArrowLeft size={22} color="#FF7A00" />
              </TouchableOpacity>

              <Text style={styles.brand}>AgroSat</Text>
            </View>

            <View style={styles.titleContainer}>
              <Text style={styles.title}>Nova fazenda</Text>
              <Text style={styles.subtitle}>
                Cadastre uma fazenda para acompanhar plantações, clima e
                recomendações.
              </Text>
            </View>

            <NewFarmForm />
          </ScrollView>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  rootContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#FF7A00",
    backgroundColor: "#FFF3E8",
    alignItems: "center",
    justifyContent: "center",
  },

  brand: {
    color: "#FF7A00",
    fontSize: 22,
    fontWeight: "700",
  },

  titleContainer: {
    marginTop: 40,
    marginBottom: 32,
  },

  title: {
    color: "#FF7A00",
    fontSize: 34,
    fontWeight: "700",
    marginBottom: 8,
  },

  subtitle: {
    color: "#666666",
    fontSize: 15,
    lineHeight: 22,
  },
});

export default NewFarm;
