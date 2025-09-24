import { Container } from "~/components/Container";
import logo from "@/../public/logo.png";
import { NavLink } from "react-router";

export default function AppFooter() {
  return (
    <footer className="border-t bg-white text-gray-600">
      <Container className="flex flex-col items-center space-y-4 py-8 text-center">
        <NavLink to={"/"}>
          <img className={"w-[110px]"} alt="brand" src={logo} />
        </NavLink>
        <p className="text-sm">Dara Game</p>
        <p className="text-xs text-gray-400">© 2025 Dara Game App.</p>
      </Container>
    </footer>
  );
}
