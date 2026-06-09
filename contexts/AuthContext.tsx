import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";
import { createContext, ReactNode, useEffect, useState } from "react";

export const AuthContext = createContext({} as AuthContextType);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = await AsyncStorage.getItem("jwt_token");

        if (token) {
          const decoded = jwtDecode<JwtPayload>(token);
          setUser({ userId: decoded.userId, email: decoded.sub });
        }
      } catch {
        await AsyncStorage.removeItem("token");

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const storeUser = async (token: string) => {
    await AsyncStorage.setItem("jwt_token", token);
    const decoded = jwtDecode<JwtPayload>(token);
    setUser({ userId: decoded.userId, email: decoded.sub });
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("jwt_token");
      setUser(null);
    } catch (error) {
      console.error("Erro ao realizar logout:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, setUser, storeUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
