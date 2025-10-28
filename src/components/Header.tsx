import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h1 className="logo">Ticketa</h1>
      <nav className="nav">
        <Link to="/login" className="btn login">Login</Link>
        <Link to="/signup"  className="btn get-started">Get Started</Link>
      </nav>
    </header>
  );
}
