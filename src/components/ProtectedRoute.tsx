import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supaAuth } from "../utils/auth";
import "../styles/protected.scss";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authStatus = await supaAuth.isAuthenticated();
        setIsAuthenticated(authStatus);
        
        if (!authStatus) {
          // Clear any stale session data
          localStorage.removeItem("ticketapp_session");
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  // Show nothing while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="loading-screen">
        <p>Loading...</p>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

