import { loadMe, updateUser } from "@/services/apiService";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import MyButton from "../ui/MyButton";
import MyTextInput from "../ui/MyTextInput";

interface UpdateUserFormProps {
  isEditing: boolean;
  setIsEditing: Dispatch<SetStateAction<boolean>>;
}

interface UserDetails {
  id: number;
  name: string;
  email: string;
  phone: string;
}

const UpdateUserForm = ({ isEditing, setIsEditing }: UpdateUserFormProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState("");

  const handleUpdateUser = async () => {
    try {
      await updateUser({
        name,
        email,
        phone,
        currentPassword,
      });

      setIsEditing(false);
      setCurrentPassword("");
      Alert.alert("Sucesso", "Perfil atualizado com sucesso.");
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
      );
    }
  };

  useEffect(() => {
    const loadUserData = async () => {
      try {
        setError("");

        const user: UserDetails = await loadMe();

        setName(user.name);
        setEmail(user.email);
        setPhone(user.phone);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Não foi possível carregar os dados do usuário.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color="#FF7A00" />
      </View>
    );
  }

  if (error !== "") {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Ocorreu um erro:</Text>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.formContainer}>
      <MyTextInput
        label="Nome"
        placeholder="Seu nome"
        value={name}
        onChangeText={setName}
        editable={isEditing}
        autoCapitalize="words"
      />

      <MyTextInput
        label="Email"
        placeholder="Seu email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        editable={isEditing}
        autoCapitalize="none"
      />

      <MyTextInput
        label="Telefone"
        placeholder="Seu telefone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        editable={isEditing}
        autoCapitalize="none"
      />

      <MyTextInput
        label="Senha atual"
        placeholder="Digite sua senha atual"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        editable={isEditing}
        secureTextEntry
        autoCapitalize="none"
      />

      {isEditing && (
        <MyButton text="Salvar alterações" onPress={handleUpdateUser} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    gap: 16,
  },

  changePasswordButton: {
    alignSelf: "flex-start",
  },

  changePasswordText: {
    color: "#FF7A00",
    fontWeight: "600",
  },
});

export default UpdateUserForm;
