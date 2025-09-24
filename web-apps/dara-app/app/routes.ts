import { layout, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  layout("layouts/home-layout.tsx", [
    route("/", "pages/home.tsx"),
    route("/profile", "pages/profile.tsx"),
    route("/auth/login", "pages/auth/login.tsx"),
  ]),
] satisfies RouteConfig;
