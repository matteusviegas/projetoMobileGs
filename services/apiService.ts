import AsyncStorage from "@react-native-async-storage/async-storage";
import { jwtDecode } from "jwt-decode";

const API_URL = "http://192.168.0.196:8080/api";

// const API_URL = "https://agrosat-rm560169.azurewebsites.net/api";

export type UpdateUserDTO = {
  name: string;
  email: string;
  phone: string;
  currentPassword: string;
};

export const registerUser = async (payload: RegisterUserDTO) => {
  try {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 409) {
      throw new Error("Este email já está cadastrado.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível realizar o cadastro.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};

export const loginUser = async (payload: LoginUserDTO) => {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.status === 401) {
      throw new Error("Email ou senha inválidos.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível realizar o login.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};

export const loadMe = async () => {
  const token = await AsyncStorage.getItem("jwt_token");

  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const decoded = jwtDecode<JwtPayload>(token);

  const response = await fetch(`${API_URL}/users/${decoded.userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar os dados do usuário.");
  }

  return await response.json();
};

export const loadUserFarms = async () => {
  try {
    const token = await AsyncStorage.getItem("jwt_token");

    if (!token) {
      throw new Error("Usuário não autenticado.");
    }

    const decoded = jwtDecode<JwtPayload>(token);
    const response = await fetch(`${API_URL}/users/${decoded.userId}/farms`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403) {
      throw new Error("Acesso negado.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível carregar as fazendas.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};

export const updateUser = async (payload: UpdateUserDTO) => {
  try {
    const token = await AsyncStorage.getItem("jwt_token");

    if (!token) {
      throw new Error("Usuário não autenticado.");
    }

    const decoded = jwtDecode<JwtPayload>(token);

    const response = await fetch(`${API_URL}/users/${decoded.userId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        actualPassword: payload.currentPassword,
        newPassword: payload.currentPassword,
      }),
    });

    if (response.status === 400) {
      throw new Error("Dados inválidos ou senha atual incorreta.");
    }

    if (response.status === 401) {
      throw new Error("Senha atual incorreta.");
    }

    if (response.status === 403) {
      throw new Error("Acesso negado.");
    }

    if (response.status === 409) {
      throw new Error("Este email já está cadastrado.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível atualizar o usuário.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};

export const deleteUser = async () => {
  try {
    const token = await AsyncStorage.getItem("jwt_token");

    if (!token) {
      throw new Error("Usuário não autenticado.");
    }

    const decoded = jwtDecode<JwtPayload>(token);

    const response = await fetch(`${API_URL}/users/${decoded.userId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (response.status === 403) {
      throw new Error("Acesso negado.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível deletar o usuário.");
    }

    return true;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};

export const loadCities = async () => {
  const response = await fetch(`${API_URL}/cities`);
  return await response.json();
};

export const createFarm = async (payload: CreateFarmDTO) => {
  try {
    const token = await AsyncStorage.getItem("jwt_token");

    if (!token) {
      throw new Error("Usuário não autenticado.");
    }

    console.log(payload.cityId);

    const response = await fetch(`${API_URL}/farms`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        latitude: -23.55052,
        longitude: -46.633308,
        totalArea: payload.totalArea,
        cityId: 3,
        status: "A",
      }),
    });

    if (response.status === 403) {
      throw new Error("Acesso negado.");
    }

    if (response.status >= 500) {
      throw new Error("Erro interno do servidor.");
    }

    if (!response.ok) {
      throw new Error("Não foi possível cadastrar a fazenda.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Ocorreu um erro inesperado.");
  }
};
