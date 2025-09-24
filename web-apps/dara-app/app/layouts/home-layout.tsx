import { Outlet } from "react-router";
import AppHeader from "~/components/AppHeader";
import { Container } from "~/components/Container";
import AppFooter from "~/components/AppFooter";

export default function HomeLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-16">
      <AppHeader />
      <Container className="min-h-[calc(100vh-64px)] w-full py-6">
        <Outlet />
      </Container>
      <AppFooter />
    </div>
  );
}
