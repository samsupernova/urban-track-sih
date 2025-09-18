import { Outlet, useNavigation } from "react-router-dom";
import Header from "./Header";
// import Footer from "./Footer";

function AppLayout() {
  const navigation = useNavigation();

  return (
    <div className="grid grid-rows-[auto_1fr] h-screen">
      <Header />

      <main className="overflow-scroll">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
