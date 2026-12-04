
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";

import MissionExplorer from "./pages/missions/MissionExplorer";
import MissionDetails from "./pages/missions/MissionDetails";
import ChallengePlay from "./pages/missions/ChallengePlay";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import useAuthStore from "./store/authStore";

import {
  ShieldCheck,
  ArrowLeft,
  Home as HomeIcon,
} from "lucide-react";

function NotFound() {
  return (
    <main className="cq-page-background flex min-h-screen items-center justify-center px-5">
      <div className="cq-fade-up w-full max-w-lg rounded-3xl border border-white bg-white p-10 text-center shadow-xl shadow-indigo-100/50">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50">
          <ShieldCheck size={42} className="text-indigo-600" />
        </div>

        <h1 className="mt-7 text-7xl font-black tracking-tight cq-gradient-text">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-slate-800">
          Lost in Cyberspace?
        </h2>

        <p className="mt-3 leading-7 text-slate-500">
          The page you're looking for doesn't exist or may have
          been moved to another location.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

          <button
            onClick={() => {
              window.location.href = "/";
            }}
            className="cq-gradient-button inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold"
          >
            <HomeIcon size={18} />
            Home
          </button>
        </div>
      </div>
    </main>
  );
}

function App() {
  const fetchCurrentUser = useAuthStore(
    (state) => state.fetchCurrentUser
  );

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Mission Explorer */}
        <Route
          path="/missions"
          element={
            <ProtectedRoute>
              <MissionExplorer />
            </ProtectedRoute>
          }
        />

        {/* Interactive Challenge */}
        <Route
          path="/missions/:slug/play"
          element={
            <ProtectedRoute>
              <ChallengePlay />
            </ProtectedRoute>
          }
        />

        {/* Mission Details */}
        <Route
          path="/missions/:slug"
          element={
            <ProtectedRoute>
              <MissionDetails />
            </ProtectedRoute>
          }
        />

        {/* Unknown Routes */}
        <Route path="/404" element={<NotFound />} />

        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
