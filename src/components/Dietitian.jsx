
import "../Css/Dietitian.css";
import { Link } from "react-router-dom";

const Dietitian = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="dietitian-hero">

        <Link to="/" className="dietitian-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="dietitian-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="dietitian-hero-title">
              Dietitian Consultation
            </h1>

            <p className="dietitian-hero-subtitle">
              Nourish Your Body, Transform Your Lifestyle.
              Personalized Nutrition for a Healthier Tomorrow.
            </p>

            <button className="btn dietitian-btn btn-lg">
              Book Consultation
            </button>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-dietitian py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/dietitian-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Dietitian Consultation"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="dietitian-section-heading">
                Your Journey Towards a Healthier Lifestyle
              </h2>

              <p className="dietitian-section-text">

                At <strong>Hayal Events</strong>, we believe
                that a healthy lifestyle begins with balanced
                nutrition and mindful eating habits.

              </p>

              <p className="dietitian-section-text">

                Our dietitian consultation service focuses
                on personalized nutrition guidance based on
                your lifestyle, food preferences and wellness goals.

              </p>

              <p className="dietitian-section-text">

                Discover practical and sustainable eating
                habits that help you build a healthier
                relationship with food.

              </p>

              <button className="btn dietitian-btn mt-3">
                Contact Our Dietitian
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="dietitian-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="dietitian-section-heading">
              Our Nutrition Services
            </h2>

            <p className="text-muted">
              Personalized guidance for your health
              and wellness journey.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  🥗
                </div>

                <h4>Personalized Diet Plans</h4>

                <p>
                  Customized nutrition plans based on
                  your lifestyle, preferences and health goals.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  ⚖️
                </div>

                <h4>Weight Management</h4>

                <p>
                  Sustainable nutrition guidance to
                  support healthy weight management.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  🥑
                </div>

                <h4>Healthy Meal Planning</h4>

                <p>
                  Balanced and practical meal plans
                  designed around your everyday routine.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  💪
                </div>

                <h4>Fitness Nutrition</h4>

                <p>
                  Nutrition guidance to support
                  physical activity, fitness and recovery.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  🍎
                </div>

                <h4>Lifestyle & Wellness</h4>

                <p>
                  Build healthier eating habits through
                  mindful food choices and balanced nutrition.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="dietitian-card">

                <div className="dietitian-service-icon">
                  👩‍⚕️
                </div>

                <h4>One-to-One Consultation</h4>

                <p>
                  Individual nutrition consultations
                  focused on your personal wellness needs.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default Dietitian;
