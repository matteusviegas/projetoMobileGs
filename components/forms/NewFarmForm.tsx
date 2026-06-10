import { createFarm, loadCities } from "@/services/apiService";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import MyButton from "../ui/MyButton";
import MySelectInput from "../ui/MySelectInput";
import MyTextInput from "../ui/MyTextInput";

type City = {
  id: number;
  name: string;
};

type NewFarmErrors = {
  name?: string;
  totalArea?: string;
  cityId?: string;
};

const NewFarmForm = () => {
  const [name, setName] = useState("");
  const [totalArea, setTotalArea] = useState("");
  const [cityId, setCityId] = useState("");

  const [cities, setCities] = useState<City[]>([]);
  const [errors, setErrors] = useState<NewFarmErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: NewFarmErrors = {};

    if (!name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!totalArea.trim()) {
      newErrors.totalArea = "Área total é obrigatória";
    } else if (Number(totalArea) <= 0) {
      newErrors.totalArea = "Área total deve ser maior que zero";
    }

    if (!cityId) {
      newErrors.cityId = "Cidade é obrigatória";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const loadFormData = async () => {
    try {
      const data = await loadCities();
      setCities(data);
    } catch {
      Alert.alert("Erro", "Não foi possível carregar as cidades.");
    }
  };

  const onSubmit = async () => {
    const isValid = validateForm();

    if (!isValid) return;

    try {
      setIsLoading(true);

      await createFarm({
        name,
        totalArea: Number(totalArea),
        cityId: cities.find((city) => city.name === cityId)?.id ?? 0,
      });

      Alert.alert("Sucesso", "Fazenda cadastrada com sucesso.");
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Ocorreu um erro inesperado.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFormData();
  }, []);

  return (
    <View style={styles.formContainer}>
      <MyTextInput
        label="Nome"
        placeholder="Insira o nome da fazenda"
        value={name}
        onChangeText={setName}
        errorMessage={errors.name}
      />

      <MyTextInput
        label="Área total"
        placeholder="Insira a área total"
        value={totalArea}
        onChangeText={setTotalArea}
        errorMessage={errors.totalArea}
        keyboardType="numeric"
      />

      <MySelectInput
        label="Cidade"
        value={cityId}
        onChangeValue={setCityId}
        errorMessage={errors.cityId}
        options={cities.map((city) => ({
          label: city.name,
          value: String(city.id),
        }))}
      />

      <MyButton
        text="Cadastrar fazenda"
        onPress={onSubmit}
        isLoading={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    gap: 16,
  },
});

export default NewFarmForm;
