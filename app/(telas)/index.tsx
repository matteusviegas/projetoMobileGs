import { AuthContext } from "@/contexts/AuthContext";
import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { logout } = useContext(AuthContext);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Você esta autenticado.</Text>
      <TouchableOpacity onPress={logout}>
        <Text>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
