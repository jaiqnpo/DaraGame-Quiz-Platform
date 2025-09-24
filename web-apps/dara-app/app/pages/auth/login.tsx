import type { Route } from "./+types/login";
import React from "react";
import Login from "~/modules/auth/Login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dara Game - Login" },
    { name: "description", content: "Welcome to Dara Game!" },
  ];
}

export default function LoginPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="mb-7">Login</h1>
      <div className="w-full bg-white max-w-sm border p-6 rounded-xl shadow-sm">
        <Login />
      </div>
    </main>
  );
}
