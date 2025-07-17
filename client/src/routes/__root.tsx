import { createRootRoute, Outlet } from "@tanstack/react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { Header } from "@/components/side-header";

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="text-foreground flex min-h-screen flex-col bg-[#f5f5ed]">
        <Header />
        <main className="container mx-auto grow p-4">
          <Outlet />
        </main>
        <footer className="p-4 text-center">
          <p className="text-muted-foreground text-sm">BetterNews &copy;</p>
        </footer>
      </div>
      <ReactQueryDevtools />
      <TanStackRouterDevtools />
    </>
  ),
});
