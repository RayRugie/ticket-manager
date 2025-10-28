import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supaAuth } from "../utils/auth";
import { toast as notify, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";

interface AuthFormProps {
  mode: "login" | "signup";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password) {
      notify.error("All fields are required");
      setLoading(false);
      return;
    }

    try {
      if (mode === "signup") {
        const { error } = await supaAuth.signup(email, password);
        if (error) throw error;
        notify.success("Signup successful! Check your email to confirm.");
      } else {
        const { data, error } = await supaAuth.login(email, password);
        if (error) throw error;
        notify.success("Login successful! Redirecting...");

        // Give Supabase a moment to establish session
        setTimeout(() => navigate("/dashboard"), 1500);
      }
    } catch (error: any) {
      notify.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{mode === "login" ? "Welcome Back" : "Create an Account"}</h2>

        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign Up"}
        </button>

        <p className="switch">
          {mode === "login" ? (
            <>
              Don’t have an account? <a href="/signup">Sign up</a>
            </>
          ) : (
            <>
              Already have an account? <a href="/login">Login</a>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
