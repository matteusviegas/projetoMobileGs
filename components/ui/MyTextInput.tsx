import { StyleSheet, Text, TextInput, View } from "react-native";

const MyTextInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  errorMessage,
  keyboardType = "default",
  secureTextEntry = false,
  autoCapitalize = "sentences",
}: MyTextInputProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, errorMessage ? styles.inputError : null]}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
      />

      {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  label: {
    color: "#FF7A00",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF7A00",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333333",
  },

  inputError: {
    borderColor: "#E53935",
  },

  errorMessage: {
    color: "#E53935",
    fontSize: 12,
    marginTop: 4,
  },
});

export default MyTextInput;
