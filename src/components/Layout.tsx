import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";

export default function Layout() {
  const { pathname } = useLocation();

  const config = {
    "/": { title: "TO-DO APP", showBack: false },
    "/add": { title: "Add Item", showBack: true },
  };

  const dynamic = pathname.startsWith("/edit")
    ? { title: "Edit Item", showBack: true }
    : config[pathname as keyof typeof config] || {
        title: "TO-DO APP",
        showBack: false,
      };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header {...dynamic} />
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
