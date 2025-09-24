import { Button } from "~/components/ui/button";
import { authService } from "../../../lib/services";
import { useNavigate } from "react-router";
import { useAuth } from "~/contexts/AuthContext";

export default function LogoutBtn() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <Button
      onClick={async () => {
        await authService.authControllerSignOut();
        logout();
        navigate("/auth/login");
      }}
    >
      Logout
    </Button>
  );
}
