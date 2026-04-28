import { useApp } from "./Context/AppContext";
import ProfileSelector from "./pages/ProfileSelector";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import WatchPage from "./pages/WatchPage";
import Navbar from "./Components/Navbar";

const AppContent = () => {
  const { currentPage, currentProfile } = useApp();

  if (!currentProfile || currentPage === "profiles") {
    return <ProfileSelector />;
  }

  return (
    <>
      {currentPage !== "watch" && <Navbar />}
      {currentPage === "home" && <Home />}
      {currentPage === "categories" && <Categories />}
      {currentPage === "watch" && <WatchPage />}
    </>
  );
};

export default AppContent;
