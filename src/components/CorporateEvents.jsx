import "../Css/CorporateEvents.css";
import { Link} from "react-router-dom";




const CorporateEvents = () => {

  return (
    <>


      {/* ================= HERO ================= */}

<section className="corporate-hero">

  <Link to="/" className="back-btn">
    <i className="fa-solid fa-arrow-left me-2"></i>
    Back to Home
  </Link>

  <div className="hero-overlay">

    <div className="container text-center text-white">

      <h1 className="hero-title">
        Corporate Events
      </h1>

      <p className="hero-subtitle">
        Professional Event Management Solutions
        for Conferences, Product Launches,
        Annual Meetings & Business Celebrations.
      </p>

      <button className="btn btn-warning btn-lg hero-btn">
        Book Consultation
      </button>

    </div>

  </div>

</section>

      {/* ================= ABOUT ================= */}

      <section className="about-corporate py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/corporate-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Corporate Events"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="section-heading">
                Elevating Every Corporate Experience
              </h2>

              <p className="section-text">

                At <strong>Hayal Events</strong>, we believe every
                corporate event is an opportunity to strengthen
                relationships, celebrate achievements, and build
                your brand.

              </p>

              <p className="section-text">

                From executive meetings and conferences to
                product launches and award ceremonies,
                we deliver seamless event experiences
                with creativity, precision, and professionalism.

              </p>

              <button className="btn btn-dark mt-3">
                Contact Our Team
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="corporate-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="section-heading">
              Corporate Event Solutions
            </h2>

            <p className="text-muted">

              End-to-end event planning tailored
              to your business goals.

            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🎤
                </div>

                <h4>Conferences</h4>

                <p>

                  Professional conferences with
                  flawless planning and execution.

                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🚀
                </div>

                <h4>Product Launches</h4>

                <p>

                  Make your next launch memorable
                  with premium event experiences.

                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🏆
                </div>

                <h4>Award Ceremonies</h4>

                <p>

                  Celebrate success with elegant
                  award functions and gala nights.

                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🤝
                </div>

                <h4>Business Meetings</h4>

                <p>

                  Corporate meetings planned with
                  precision and professionalism.

                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🎉
                </div>

                <h4>Annual Celebrations</h4>

                <p>

                  Celebrate milestones with
                  memorable annual gatherings.

                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="corporate-card">

                <div className="service-icon">
                  🌟
                </div>

                <h4>Custom Events</h4>

                <p>

                  Tailor-made corporate events
                  designed for your organization.

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default CorporateEvents;