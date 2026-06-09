import RegisterForm from "@/components/forms/RegisterForm";
import { router } from "expo-router";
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

const Register = () => {
  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <SafeAreaView style={styles.rootContainer}>
            <Text style={styles.title}>Cadastro</Text>

            <RegisterForm />

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>Já tem uma conta?</Text>

              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text style={styles.registerLink}>Faça login</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },

  rootContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingVertical: 32,
  },

  title: {
    fontSize: 36,
    fontWeight: "700",
    color: "#FF7A00",
    textAlign: "center",
    marginBottom: 32,
  },

  registerContainer: {
    marginTop: 24,
    alignItems: "center",
  },

  registerText: {
    color: "#666",
  },

  registerLink: {
    color: "#FF7A00",
    fontWeight: "600",
    marginTop: 4,
  },
});

export default Register;
