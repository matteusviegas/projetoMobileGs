import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import LoadingScreen from "@/components/ui/LoadingScreen";
import { loadUserFarms } from "@/services/apiService";
import { router } from "expo-router";
import { User } from "lucide-react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

interface Farm {
  farmId: number;
  name: string;
  latitude: number;
  longitude: number;
  status: "A" | "I";
  totalArea: number;
  userId: number;
  cityId: number;
}

const Index = () => {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFarms = async () => {
    try {
      setError("");

      const data = await loadUserFarms();
      setFarms(data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFarms();
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <SafeAreaView style={styles.rootContainer}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Ops, ocorreu um erro</Text>
          <Text style={styles.errorMessage}>
            Não foi possível carregar suas fazendas.
          </Text>

          <TouchableOpacity style={styles.retryButton} onPress={loadFarms}>
            <Text style={styles.retryButtonText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.rootContainer}>
      <FlatList
        data={farms}
        keyExtractor={(item) => String(item.farmId)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.farmCard}>
            <Text style={styles.farmName}>{item.name}</Text>
            <Text style={styles.farmInfo}>Ver detalhes da fazenda</Text>
          </TouchableOpacity>
        )}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <View style={styles.topBar}>
              <View>
                <Text style={styles.welcomeText}>Seja bem-vindo à</Text>
                <Text style={styles.appName}>AgroSat</Text>
              </View>

              <TouchableOpacity
                style={styles.profileButton}
                onPress={() => router.push("/perfil")}
              >
                <User size={24} color="#FF7A00" />
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Suas Fazendas</Text>

            <TouchableOpacity
              style={styles.createButton}
              onPress={() => router.push("/nova-fazenda")}
            >
              <Text style={styles.createButtonText}>Criar fazenda</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              Parece que você ainda não tem nenhuma fazenda
            </Text>

            <Text style={styles.emptyText}>
              Crie uma fazenda para começar a acompanhar seus dados agrícolas.
            </Text>

            <TouchableOpacity
              style={styles.createButton}
              onPress={() => router.push("/nova-fazenda")}
            >
              <Text style={styles.createButtonText}>Criar fazenda</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  listContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },

  header: {
    marginBottom: 24,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
  },

  welcomeText: {
    color: "#666666",
    fontSize: 16,
  },

  appName: {
    color: "#FF7A00",
    fontSize: 34,
    fontWeight: "700",
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF3E8",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FF7A00",
  },

  sectionTitle: {
    color: "#222222",
    fontSize: 22,
    fontWeight: "700",
  },

  farmCard: {
    backgroundColor: "#FFF8F0",
    borderWidth: 1,
    borderColor: "#FFD2A6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },

  farmName: {
    color: "#222222",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },

  farmInfo: {
    color: "#666666",
    fontSize: 14,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
  },

  emptyTitle: {
    color: "#222222",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },

  emptyText: {
    color: "#666666",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
  },

  createButton: {
    backgroundColor: "#FF7A00",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },

  createButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  errorTitle: {
    color: "#222222",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },

  errorMessage: {
    color: "#666666",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
  },

  retryButton: {
    backgroundColor: "#FF7A00",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Index;
