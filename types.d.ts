interface LoginErrors {
  email?: string;
  password?: string;
}

interface RegisterErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  passwordConfirmation?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  setUser: Dispatch<SetStateAction<User | null>>;
  storeUser: (token: string) => void;
  logout: () => void;
}

interface User {
  userId: number;
  email: string;
}

interface JwtPayload {
  userId: number;
  sub: string;
}

// Props
interface MyButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

interface MyTextInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  errorMessage?: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  editable?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

// DTOs
interface RegisterUserDTO {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface LoginUserDTO {
  email: string;
  password: string;
}

interface CreateFarmDTO {
  name: string;
  totalArea: number;
  cityId: number;
}
