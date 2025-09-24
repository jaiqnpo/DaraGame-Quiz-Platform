import type { Route } from "./+types/profile";
import React from "react";
import { useAuth } from "~/contexts/AuthContext";
import LogoutBtn from "~/modules/auth/LogoutBtn";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dara Game - Profile" },
    { name: "description", content: "Welcome to Dara Game!" },
  ];
}

export default function Profile() {
  const { user } = useAuth();
  const userJson = JSON.stringify(user, null, 4);
  return (
    <main>
      Profile page
      <div>user: {userJson}</div>
      {user && <LogoutBtn />}
    </main>
  );
}
