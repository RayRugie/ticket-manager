import AuthForm from "../components/AuthForm";
import "../styles/auth.scss";
import { Link } from "react-router-dom";

import Footer from "../components/Footer";

export default function Signup() {
  return (
    <div className="auth-page">
      <header>      
        <Link to="/" className="back-link">Back</Link>
      </header>
      <AuthForm mode="signup" />
      <Footer />
    </div>
  );
}
