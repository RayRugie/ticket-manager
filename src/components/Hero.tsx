import wave from "../assets/wave.svg"
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Manage Tickets. Simplify Support.</h2>
        <p>
          Ticketa helps teams resolve issues faster — from customer requests to
          internal operations. One dashboard. Endless clarity.
        </p>
        <div className="cta-buttons">
          <Link to="/signup" className="btn primary">Get Started</Link>
          <Link to="/login" className="btn secondary">Login</Link>
        </div>
      </div>
      <div className="decor-circle" />
      <div className="decor-circle1" />
      <img src={wave} alt="wave" className="wave" />
    </section>
  );
}
