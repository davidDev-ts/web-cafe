type LoginCredentials = {
  email: string;
  password: string;
};

type AuthUser = {
  id: string;
  email: string;
  name: string;
};

type LoginResponse = {
  token: string;
  user: AuthUser;
};

export type { LoginCredentials, AuthUser, LoginResponse };
