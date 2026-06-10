import UpdateUserForm from "@/components/forms/UpdateUserForm";
import { AuthContext } from "@/contexts/AuthContext";
import { deleteUser } from "@/services/apiService";
import { router } from "expo-router";
import { ArrowLeft, LogOut } from "lucide-react-native";
import { useContext, useState } from "react";
import {
  Alert,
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

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const handleDeleteAccount = async () => {
    Alert.alert("Excluir conta", "Tem certeza que deseja excluir sua conta?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteUser();
            logout();
            router.push("/login");
          } catch (error) {
            Alert.alert(
              "Erro",
              error instanceof Error
                ? error.message
                : "Ocorreu um erro inesperado.",
            );
          }
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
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
                style={styles.iconButton}
                onPress={() => router.back()}
              >
                <ArrowLeft size={22} color="#FF7A00" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutButton}
                onPress={handleLogout}
              >
                <LogOut size={20} color="#FFFFFF" />
                <Text style={styles.logoutText}>Sair</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.title}>Perfil do usuário</Text>

            <TouchableOpacity
              style={[styles.editButton, isEditing && styles.editButtonActive]}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text
                style={[
                  styles.editButtonText,
                  isEditing && styles.editButtonActiveText,
                ]}
              >
                {isEditing ? "Cancelar edição" : "Editar perfil"}
              </Text>
            </TouchableOpacity>

            <UpdateUserForm isEditing={isEditing} setIsEditing={setIsEditing} />

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDeleteAccount}
            >
              <Text style={styles.deleteButtonText}>Deletar conta</Text>
            </TouchableOpacity>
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
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#FF7A00",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF3E8",
  },

  logoutButton: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#FF7A00",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FF7A00",
    marginTop: 32,
    marginBottom: 24,
  },

  editButton: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FF7A00",
    marginBottom: 24,
  },

  editButtonActive: {
    backgroundColor: "#FF7A00",
  },

  editButtonText: {
    color: "#FF7A00",
    fontWeight: "600",
  },

  editButtonActiveText: {
    color: "#FFFFFF",
  },

  deleteButton: {
    borderWidth: 1,
    borderColor: "#E53935",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },

  deleteButtonText: {
    color: "#E53935",
    fontWeight: "700",
    fontSize: 16,
  },
});

export default Profile;
