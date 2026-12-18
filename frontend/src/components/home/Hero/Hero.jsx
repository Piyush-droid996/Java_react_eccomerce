import { Link } from "react-router-dom";
import { FaArrowRight, FaBookOpen, FaLaptop, FaStore } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow"><FaStore aria-hidden="true" /> A thoughtful way to shop</p>
          <h1>Find something useful. <span>Make it yours.</span></h1>
          <p className="hero-description">
            Explore the EazyStore catalog across electronics, fashion, home,
            books, sports and beauty.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary btn-lg" to="/#featured">
              Browse products <FaArrowRight aria-hidden="true" />
            </Link>
            <a className="hero-secondary-link" href="#categories">
              Explore categories
            </a>
          </div>
          <div className="hero-category-hint">
            <span><FaLaptop aria-hidden="true" /> Everyday tech</span>
            <span><FaBookOpen aria-hidden="true" /> More to discover</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-backdrop" />
          <img className="hero-art-main" src="/seed-products/electronics.svg" alt="" />
          <div className="hero-art-card hero-art-card-books">
            <img src="/seed-products/books.svg" alt="" />
          </div>
          <div className="hero-art-label">A catalog for everyday life</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
