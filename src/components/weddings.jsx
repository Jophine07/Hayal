
import "../Css/WeddingEvents.css";
import { Link } from "react-router-dom";

const WeddingEvents = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="wedding-hero">

        <Link to="/" className="wedding-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="wedding-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="wedding-hero-title">
              Weddings
            </h1>

            <p className="wedding-hero-subtitle">
              Turning Your Dream Wedding into a Beautiful Reality.
              Every Moment, Every Detail, Every Memory.
            </p>

            <button className="btn wedding-btn btn-lg">
              Plan Your Wedding
            </button>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-wedding py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/wedding-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Wedding Celebration"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="wedding-section-heading">
                Your Love Story, Our Beautiful Creation
              </h2>

              <p className="wedding-section-text">

                At <strong>Hayal Events</strong>, we believe
                every love story deserves a celebration as
                unique and beautiful as the couple behind it.

              </p>

              <p className="wedding-section-text">

                From intimate ceremonies to grand wedding
                celebrations, we bring your dreams to life
                with elegant decorations, seamless planning,
                and unforgettable experiences.

              </p>

              <p className="wedding-section-text">

                Let us take care of every little detail,
                while you enjoy the most beautiful day
                of your life.

              </p>

              <button className="btn wedding-btn mt-3">
                Contact Our Wedding Team
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="wedding-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="wedding-section-heading">
              Our Wedding Services
            </h2>

            <p className="text-muted">
              Everything you need to make your special
              day truly unforgettable.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  💍
                </div>

                <h4>Wedding Planning</h4>

                <p>
                  Complete wedding planning and coordination,
                  ensuring a stress-free and memorable celebration.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  🌸
                </div>

                <h4>Stage & Floral Decorations</h4>

                <p>
                  Elegant stage designs, beautiful floral
                  arrangements and customized wedding themes.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  📸
                </div>

                <h4>Photography & Videography</h4>

                <p>
                  Capture your precious moments with
                  beautiful photographs and cinematic videos.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  🍽️
                </div>

                <h4>Wedding Catering</h4>

                <p>
                  Delight your guests with delicious food,
                  customized menus and exceptional hospitality.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  🎶
                </div>

                <h4>Entertainment & Lighting</h4>

                <p>
                  Create magical moments with music,
                  entertainment and beautiful lighting arrangements.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="wedding-card">

                <div className="wedding-service-icon">
                  💐
                </div>

                <h4>Pre-Wedding Celebrations</h4>

                <p>
                  Celebrate every occasion with beautifully
                  planned engagements, Haldi, Mehendi
                  and reception events.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default WeddingEvents;
