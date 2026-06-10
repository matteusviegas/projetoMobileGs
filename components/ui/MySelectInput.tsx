import { Picker } from "@react-native-picker/picker";
import { StyleSheet, Text, View } from "react-native";

type Option = {
  label: string;
  value: string;
};

type MySelectInputProps = {
  label: string;
  value: string;
  onChangeValue: (value: string) => void;
  options: Option[];
  errorMessage?: string;
};

const MySelectInput = ({
  label,
  value,
  onChangeValue,
  options,
  errorMessage,
}: MySelectInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[styles.selectContainer, errorMessage && styles.selectError]}
      >
        <Picker selectedValue={value} onValueChange={onChangeValue}>
          <Picker.Item label="Selecione uma opção" value="" />

          {options.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>

      {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },

  label: {
    color: "#FF7A00",
    fontSize: 16,
    fontWeight: "600",
  },

  selectContainer: {
    borderWidth: 1,
    borderColor: "#FF7A00",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
  },

  selectError: {
    borderColor: "#E53935",
  },

  errorMessage: {
    color: "#E53935",
    fontSize: 12,
  },
});

export default MySelectInput;
