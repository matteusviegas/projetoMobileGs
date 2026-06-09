const API_URL = "http://192.168.0.196:8080/api";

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
