import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { authService } from "../../lib/services";
import { Loader2 } from "lucide-react";
import type { AuthUserModel as User } from "../../lib/open-api";

export interface AuthContext {
  user: User | null;
  setUser: (u: User | null) => void;
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
}

type UseAuth<T = User | null> = () => {
  user: T;
  isLoading: boolean;
  updateUser: (user: User) => void;
  login: (user: User) => void;
  logout: () => void;
};

export const ContextAuth = createContext<AuthContext | undefined>(undefined);

export const useAuth: UseAuth = () => {
  const context = useContext(ContextAuth);
  const navigate = useNavigate();

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  const { user, setUser, isLoading } = context;

  function logout() {
    setUser(null);
  }

  function login(user: User) {
    setUser(user);
  }

  const updateUser = (user: User) => setUser(user);

  return { user, isLoading, login, logout, updateUser };
};

export const ProviderAuth = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMe();
  }, []);

  const fetchMe = async () => {
    try {
      const res = await authService.authControllerGetMyUserInfo();
      setUser(res.data);
    } catch (e) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-10 animate-spin rounded-full" />
      </div>
    );
  }

  return (
    <ContextAuth.Provider
      value={{
        user,
        setUser,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </ContextAuth.Provider>
  );
};
