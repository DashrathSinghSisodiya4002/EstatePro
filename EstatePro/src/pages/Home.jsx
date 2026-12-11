
import { Link } from "react-router-dom";
import {
  Home as HomeIcon,
  Building2,
  KeyRound,
  ArrowRight
} from "lucide-react";

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO ESTATEPRO</span>

          <h1>
            Find Your <span>Dream Home</span>
            With Us
          </h1>

          <p>
            Discover the perfect property for your lifestyle.
            Buy, rent and explore properties with ease.
          </p>

          <div className="hero-buttons">
            <Link to="/properties" className="primary-btn">
              Explore Properties <ArrowRight size={18} />
            </Link>

            <Link to="/add-property" className="secondary-btn">
              List Your Property
            </Link>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2>Explore Properties</h2>
        <p>Find the right property for your needs.</p>

        <div className="category-grid">

          <div className="category-card">
            <HomeIcon size={35} />
            <h3>Residential</h3>
            <p>Find your perfect home.</p>
          </div>

          <div className="category-card">
            <Building2 size={35} />
            <h3>Commercial</h3>
            <p>Discover office spaces.</p>
          </div>

          <div className="category-card">
            <KeyRound size={35} />
            <h3>Rental</h3>
            <p>Explore rental properties.</p>
          </div>

        </div>
      </section>

      <section className="home-cta">
        <h2>Ready to Find Your Dream Property?</h2>
        <Link to="/properties" className="primary-btn">
          Browse Properties
        </Link>
      </section>

    </div>
  );
}

export default Home;
