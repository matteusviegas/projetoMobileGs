import { AuthContext } from "@/contexts/AuthContext";
import { loginUser, registerUser } from "@/services/apiService";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import MyButton from "../ui/MyButton";
import MyTextInput from "../ui/MyTextInput";

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [errors, setErrors] = useState<RegisterErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const { storeUser } = useContext(AuthContext);

  const validateForm = () => {
    const newErrors: RegisterErrors = {};

    if (!name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Email inválido";
    }

    if (!phone.trim()) {
      newErrors.phone = "Celular é obrigatório";
    } else if (!/^\d{10,15}$/.test(phone)) {
      newErrors.phone = "Celular deve ter entre 10 e 15 dígitos";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }

    if (!passwordConfirmation) {
      newErrors.passwordConfirmation = "Confirmação de senha é obrigatória";
    } else if (passwordConfirmation !== password) {
      newErrors.passwordConfirmation = "As senhas não conferem";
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
      await registerUser({
        name,
        email,
        phone,
        password,
      });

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
        label="Nome"
        placeholder="Insira seu nome"
        value={name}
        onChangeText={setName}
        errorMessage={errors.name}
        autoCapitalize="words"
      />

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
        label="Celular"
        placeholder="Insira seu celular"
        value={phone}
        onChangeText={setPhone}
        errorMessage={errors.phone}
        keyboardType="phone-pad"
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

      <MyTextInput
        label="Confirmar senha"
        placeholder="Confirme sua senha"
        value={passwordConfirmation}
        onChangeText={setPasswordConfirmation}
        errorMessage={errors.passwordConfirmation}
        secureTextEntry
        autoCapitalize="none"
      />

      <MyButton text="Cadastrar" onPress={onSubmit} isLoading={isSubmitting} />
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    gap: 16,
  },
});

export default RegisterForm;
