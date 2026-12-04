import React, { Suspense, lazy, useEffect, useState } from "react";
import {
  Route,
  Routes,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import Navigation from "../../components/Navigation/Navigate";
import Spinner from "../../components/Spinner/Spinner";
import {
  clearStorage,
  getRefreshToken,
  getToken,
  hasValidSession,
} from "../storage";

const Home = lazy(() => import("../../pages/Home/Index"));
const Search = lazy(() => import("../../pages/Search/Index"));
const Profile = lazy(() => import("../../pages/Profile/Index"));
const Setting = lazy(() => import("../../pages/Setting/Index"));
const Explore = lazy(() => import("../../pages/Explore/Content"));
const Notifications = lazy(() => import("../../pages/Notifications/Index"));
const Chat = lazy(() => import("../../pages/Chat/Chat"));
const Post = lazy(() => import("../../pages/Post/Index"));
const PostDetailModal = lazy(
  () => import("../../components/Modal/PostDetailModal"),
);
const Login = lazy(() => import("../../components/Auth/SignIn"));
const Register = lazy(() => import("../../components/Auth/SignUp"));

function useAuthSession() {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    hasValidSession(),
  );

  useEffect(() => {
    const syncAuth = () => {
      const valid = hasValidSession();
      if (!valid && (getToken() || getRefreshToken())) {
        clearStorage();
      }
      setIsAuthenticated(valid);
    };

    syncAuth();
    window.addEventListener("authchange", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("authchange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  return isAuthenticated;
}

const ProtectedRoute = ({ isAuthenticated }) => {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
};

const GuestRoute = ({ isAuthenticated }) => {
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
};

const PageFallback = () => (
  <div className="flex min-h-[50vh] w-full items-center justify-center">
    <Spinner />
  </div>
);

const Router = () => {
  const isAuthenticated = useAuthSession();
  const location = useLocation();
  const background = location.state && location.state.background;

  return (
    <Suspense fallback={<PageFallback />}>
      <Routes location={background || location}>
        <Route element={<GuestRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/" element={<Navigation />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="explore" element={<Explore />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="chat" element={<Chat />} />
            <Route path="post" element={<Post />} />
            <Route path="setting" element={<Setting />} />
            <Route path="p/:postId" element={<PostDetailModal />} />
            <Route path=":userNick" element={<Profile />} />
          </Route>
        </Route>

        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />}
        />
      </Routes>

      {isAuthenticated && background && (
        <Routes>
          <Route path="p/:postId" element={<PostDetailModal />} />
        </Routes>
      )}
    </Suspense>
  );
};

export default Router;
