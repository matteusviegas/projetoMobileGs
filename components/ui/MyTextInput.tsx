import { StyleSheet, Text, TextInput, View } from "react-native";

const MyTextInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  errorMessage,
  keyboardType = "default",
  secureTextEntry = false,
  editable = true,
  autoCapitalize = "sentences",
}: MyTextInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[
          styles.input,
          !editable && styles.readOnlyInput,
          errorMessage && styles.inputError,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />

      {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },

  input: {
    borderWidth: 1,
    borderColor: "#FF7A00",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    fontSize: 16,
  },

  readOnlyInput: {
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "#F5F5F5",
    color: "#222",
  },

  inputError: {
    borderColor: "#E53935",
  },

  errorMessage: {
    color: "#E53935",
    fontSize: 12,
  },
});

export default MyTextInput;
