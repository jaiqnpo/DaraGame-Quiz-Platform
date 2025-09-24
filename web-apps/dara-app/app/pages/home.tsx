import type { Route } from "./+types/home";
import React from "react";
import { Link } from "react-router-dom";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dara Game - Home" },
    { name: "description", content: "Welcome to Dara Game!" },
  ];
}

export default function Home() {
  return (
    <main>
      Home page
      <Link to="/auth/login">Login</Link>
      <Link to="/profile">Profile</Link>
    </main>
  );
}
