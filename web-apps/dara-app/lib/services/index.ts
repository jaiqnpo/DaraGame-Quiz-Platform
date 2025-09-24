import { AuthApi, Configuration, UsersApi, } from "../open-api";

const config = new Configuration({
    basePath: import.meta.env.VITE_BASE_PATH,
    baseOptions: {
        withCredentials: true,
    },
});

export const authService = new AuthApi(config);
export const userService = new UsersApi(config);
