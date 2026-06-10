import { AuthContext } from "@/contexts/AuthContext";
import { router, Slot } from "expo-router";
import { useContext, useEffect } from "react";

const AuthLayout = () => {
  const { loading, user } = useContext(AuthContext);

  useEffect(() => {
    console.log("Validando user", user);
    if (!loading && user) {
      router.replace("/");
    }
  }, [loading, user]);

  return <Slot />;
};

export default AuthLayout;
