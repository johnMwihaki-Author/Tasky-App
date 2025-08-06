import API from "../API/axios";
 type LoginType = {
  userNameOrEmail: string;
  password: string;
};
type RegisterType = {
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
};
 type PasswordUpdateType = {
  currentPassword: string;
  newPassword: string;
};

export async function Register(data: RegisterType) {
  const response = await API.post("/auth/register", data);
  return response.data;
}

export async function Login(data: LoginType) {
  const response = await API.post("/auth/login", data);
  return response.data;
}
export async function updatePassword(data: PasswordUpdateType) {
  const response = await API.patch("/auth/updatePassword", data);
  return response.data;
}

export async function logoutUser() {
  const response = await API.post("/logout");
  return response.data;
}
