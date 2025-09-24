import { NavLink } from "react-router";
import { useAuth } from "~/contexts/AuthContext";
import { Container } from "~/components/Container";
import logo from "~/../public/logo.png";
import { Button } from "~/components/ui/button";
import { Link } from "react-router-dom";

export default function AppHeader() {
  const { user } = useAuth();

  return (
    <header className="fixed top-0 z-50 h-16 w-full border-b bg-white">
      <Container className="flex h-full items-center justify-between">
        <NavLink to={"/"}>
          <img className={"h-[40px]"} alt="PROmentor" src={logo} />
        </NavLink>
        <div className="flex gap-3">
          {user ? (
            <>
              <Link to="/profile">{user.firstname}</Link>
            </>
          ) : (
            <>
              <Link to="/auth/login">
                <Button>Login</Button>
              </Link>
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
