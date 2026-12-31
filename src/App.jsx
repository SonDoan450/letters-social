import { Navigate, Route, Routes } from "react-router-dom";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LeftNav from "./components/LeftNav";
import Navigation from "./components/Navigation";
import AboutPage from "./pages/AboutPage";
import CreatePostPage from "./pages/CreatePostPage";
import HelpPage from "./pages/HelpPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MapPage from "./pages/MapPage";
import NotFoundPage from "./pages/NotFoundPage";
import NotificationsPage from "./pages/NotificationsPage";
import PostPage from "./pages/PostPage";
import ProfilePage from "./pages/ProfilePage";
import SavedPage from "./pages/SavedPage";
import SearchPage from "./pages/SearchPage";
import UserProfilePage from "./pages/UserProfilePage";
import { useApp } from "./state/AppContext";

// Trang can tai khoan: chua dang nhap thi chuyen toi /login.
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
      <Navigation />
      <div className={`shell ${user ? "" : "no-nav"}`}>
        {user && <LeftNav />}
        <main className="page">
          <Routes>
            <Route path="/" element={<Protected><HomePage /></Protected>} />
            <Route path="/create" element={<Protected><CreatePostPage /></Protected>} />
            <Route path="/map" element={<Protected><MapPage /></Protected>} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/u/:name" element={<Protected><UserProfilePage /></Protected>} />
            <Route path="/p/:id" element={<Protected><PostPage /></Protected>} />
            <Route path="/saved" element={<Protected><SavedPage /></Protected>} />
            <Route path="/search" element={<Protected><SearchPage /></Protected>} />
            <Route path="/notifications" element={<Protected><NotificationsPage /></Protected>} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
      <Footer />
      <BackToTop />
    </>
  );
}
export default App;
