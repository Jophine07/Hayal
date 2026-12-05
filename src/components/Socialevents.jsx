
import "../Css/SocialEvents.css";
import { Link } from "react-router-dom";

const SocialEvents = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="social-hero">

        <Link to="/" className="social-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="social-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="social-hero-title">
              Social Events
            </h1>

            <p className="social-hero-subtitle">
              Celebrating Life's Special Moments with Creativity,
              Happiness and Unforgettable Experiences.
            </p>

            <button className="btn social-btn btn-lg">
              Plan Your Celebration
            </button>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-social py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/social-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Social Event Celebration"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="social-section-heading">
                Making Every Celebration Extraordinary
              </h2>

              <p className="social-section-text">

                At <strong>Hayal Events</strong>, we believe
                every special moment deserves a celebration
                filled with happiness, love, and beautiful memories.

              </p>

              <p className="social-section-text">

                From birthday parties and anniversaries to
                private gatherings and family celebrations,
                we create personalized experiences that
                reflect your style and vision.

              </p>

              <p className="social-section-text">

                Let us handle every detail while you enjoy
                unforgettable moments with your loved ones.

              </p>

              <button className="btn social-btn mt-3">
                Contact Our Team
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="social-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="social-section-heading">
              Our Social Event Services
            </h2>

            <p className="text-muted">
              Beautiful celebrations designed around
              your special moments.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  🎂
                </div>

                <h4>Birthday Celebrations</h4>

                <p>
                  Creative birthday parties with customized
                  themes, decorations and entertainment.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  💖
                </div>

                <h4>Anniversary Celebrations</h4>

                <p>
                  Celebrate beautiful milestones with
                  romantic and memorable arrangements.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  🎉
                </div>

                <h4>Private Parties</h4>

                <p>
                  Personalized private parties designed
                  to bring your friends and family together.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  🍼
                </div>

                <h4>Baby Showers</h4>

                <p>
                  Welcome new beginnings with adorable
                  themes and beautiful celebration setups.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  🏡
                </div>

                <h4>Housewarming Celebrations</h4>

                <p>
                  Celebrate your new home with elegant
                  decorations and warm hospitality.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="social-card">

                <div className="social-service-icon">
                  🎊
                </div>

                <h4>Family & Festive Gatherings</h4>

                <p>
                  Bring your loved ones together with
                  joyful and beautifully organized celebrations.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default SocialEvents;
