import { data } from "react-router";
import { appRoutes } from "../constants/app-routes";
import { apiClient } from "../lib/app-axios";

export const login = async (model) => {
  const data = JSON.stringify(model);
  return await apiClient.post(
    appRoutes.auth.login,
    data,
  );
};

export const testService = async () => {
  return (await apiClient.get("users")).data;
};

export const signUp = async (model) => {
  const data = JSON.stringify(model);
  return await apiClient.post(appRoutes.auth.signup, data);
};
