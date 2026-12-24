import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import LeftNav from "./components/LeftNav";
import FeedPage from "./pages/FeedPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import NotificationsPage from "./pages/NotificationsPage";
import PostPage from "./pages/PostPage";
import SavedPage from "./pages/SavedPage";
import SearchPage from "./pages/SearchPage";
import { useApp } from "./state/AppContext";

function Protected({ children }) {
  const { user } = useApp();
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  const { user } = useApp();
  console.log("Render App");
  return (
    <>
      <Header />
      <div className={`shell ${user ? "" : "no-nav"}`}>
        {user && <LeftNav />}
        <main className="page">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Protected><FeedPage /></Protected>} />
          <Route path="/u/:name" element={<Protected><ProfilePage /></Protected>} />
          <Route path="/notifications" element={<Protected><NotificationsPage /></Protected>} />
          <Route path="/p/:id" element={<Protected><PostPage /></Protected>} />
          <Route path="/saved" element={<Protected><SavedPage /></Protected>} />
          <Route path="/search" element={<Protected><SearchPage /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </main>
      </div>
      <Footer />
      <BackToTop />
    </>
  );
}
export default App;
