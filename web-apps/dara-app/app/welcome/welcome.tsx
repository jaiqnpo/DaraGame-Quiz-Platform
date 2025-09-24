import { useAuth } from "~/contexts/AuthContext";
import { Button } from "~/components/ui/button";

export function Welcome() {
    const {user} = useAuth();


    return (
        <main>
            <h1>User: {JSON.stringify(user, null, 4)}</h1>

            <Button>
                Login
            </Button>
        </main>
    );
}
