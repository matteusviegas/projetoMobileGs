import { AuthContext } from "@/contexts/AuthContext";
import { router, Tabs } from "expo-router";
import { useContext, useEffect } from "react";

const TabsLayout = () => {
  const { loading, user } = useContext(AuthContext);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user]);

  return <Tabs screenOptions={{ headerShown: false }} />;
};

export default TabsLayout;
