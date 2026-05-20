import type { LoginResponse, LoginCredentials } from "@/types/auth.types";
import { api } from "./axios.instance";

const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<LoginResponse>("/auth/login", credentials).then((r) => r.data),
};

export { authApi };
