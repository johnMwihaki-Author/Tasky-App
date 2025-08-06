import API from "../API/axios"
import { type ProfileValues } from "../Types/types";


export async function getLoggedInUser() {
  const response = await API.get("/users/profile");
  return response.data;
}

export async function updateUserInfo(data: ProfileValues) {
  const response = await API.put("/users/update-profile", data);
  return response.data;
}

export async function uploadProfilePicture(avatarUrl: string) {
  const response = await API.patch("/user/avatar", { avatarUrl });
  return response.data;
}

export async function uploadAvatarToCloudinary(file: File) {
  const formData = new FormData();
  formData.append("avatar", file);

  const response = await API.post("/user/upload/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.avatarUrl;
}
