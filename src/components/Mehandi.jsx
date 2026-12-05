
import "../Css/Mehandi.css";
import { Link } from "react-router-dom";

const Mehandi = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="mehandi-hero">

        <Link to="/" className="mehandi-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="mehandi-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="mehandi-hero-title">
              Mehandi Arts
            </h1>

            <p className="mehandi-hero-subtitle">
              Beautiful Traditions, Timeless Designs.
              Adding Elegance to Every Special Occasion.
            </p>

            <button className="btn mehandi-btn btn-lg">
              Book Your Artist
            </button>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-mehandi py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/mehandi-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Beautiful Mehandi Designs"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="mehandi-section-heading">
                Tradition Meets Artistic Elegance
              </h2>

              <p className="mehandi-section-text">

                At <strong>Hayal Events</strong>, we believe
                every Mehandi design tells a beautiful story
                of tradition, love and celebration.

              </p>

              <p className="mehandi-section-text">

                Our Mehandi artists create elegant and
                intricate designs, combining traditional
                artistry with modern creativity to make
                your special occasions even more memorable.

              </p>

              <p className="mehandi-section-text">

                From elaborate bridal designs to simple
                and stylish patterns, we bring artistry
                and attention to detail to every design.

              </p>

              <button className="btn mehandi-btn mt-3">
                Contact Our Mehandi Artist
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="mehandi-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="mehandi-section-heading">
              Our Mehandi Services
            </h2>

            <p className="text-muted">
              Beautiful designs crafted for every
              celebration and special moment.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  👰
                </div>

                <h4>Bridal Mehandi</h4>

                <p>
                  Intricate and elegant bridal designs
                  crafted to complement your wedding
                  attire and personal style.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  🌿
                </div>

                <h4>Arabic Mehandi</h4>

                <p>
                  Beautiful floral patterns and flowing
                  designs inspired by traditional
                  Arabic artistry.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  💍
                </div>

                <h4>Engagement Mehandi</h4>

                <p>
                  Elegant and personalized designs
                  for your engagement and
                  pre-wedding celebrations.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  🌸
                </div>

                <h4>Minimalist Mehandi</h4>

                <p>
                  Simple, stylish and modern
                  designs for those who love
                  understated elegance.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  🎉
                </div>

                <h4>Festive & Party Mehandi</h4>

                <p>
                  Creative Mehandi designs for festivals,
                  family gatherings, parties and
                  special celebrations.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="mehandi-card">

                <div className="mehandi-service-icon">
                  🎨
                </div>

                <h4>Customized Mehandi</h4>

                <p>
                  Unique designs personalized
                  according to your preferences,
                  themes and artistic vision.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default Mehandi;
