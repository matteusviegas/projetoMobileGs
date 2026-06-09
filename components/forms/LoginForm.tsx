import { AuthContext } from "@/contexts/AuthContext";
import { loginUser } from "@/services/apiService";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import MyButton from "../ui/MyButton";
import MyTextInput from "../ui/MyTextInput";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<LoginErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const { storeUser } = useContext(AuthContext);

  const validateForm = () => {
    const newErrors: LoginErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email é obrigatório";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async () => {
    setIsSubmitting(true);

    const isValid = validateForm();

    if (!isValid) {
      setIsSubmitting(false);
      return;
    }

    try {
      const { token } = await loginUser({ email, password });
      storeUser(token);
      router.push("/");
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.formContainer}>
      <MyTextInput
        label="Email"
        placeholder="Insira seu email"
        value={email}
        onChangeText={setEmail}
        errorMessage={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <MyTextInput
        label="Senha"
        placeholder="Insira sua senha"
        value={password}
        onChangeText={setPassword}
        errorMessage={errors.password}
        secureTextEntry
        autoCapitalize="none"
      />

      <MyButton text="Login" onPress={onSubmit} isLoading={isSubmitting} />
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    gap: 16,
  },
});

export default LoginForm;
