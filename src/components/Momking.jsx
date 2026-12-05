
import "../Css/HomeBaking.css";
import { Link } from "react-router-dom";

const Momking = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="baking-hero">

        <Link to="/" className="baking-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="baking-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="baking-hero-title">
              Hayal MomKing Home Baking
            </h1>

            <p className="baking-hero-subtitle">
              Baked with Love, Crafted with Care,
              and Made to Sweeten Your Special Moments.
            </p>

            <button className="btn baking-btn btn-lg">
              Order Now
            </button>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-baking py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/baking-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Hayal MomKing Home Baking"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="baking-section-heading">
                Homemade Happiness in Every Bite
              </h2>

              <p className="baking-section-text">

                At <strong>Hayal MomKing Home Baking</strong>,
                we believe the sweetest memories begin
                with something made from the heart.

              </p>

              <p className="baking-section-text">

                From beautifully customized cakes to
                delicious homemade desserts, we bring
                together creativity, passion and flavour
                to make every occasion extra special.

              </p>

              <p className="baking-section-text">

                Whether it's a birthday, wedding,
                anniversary or a simple moment of happiness,
                we are here to make your celebrations sweeter.

              </p>

              <button className="btn baking-btn mt-3">
                Contact Our Baking Team
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="baking-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="baking-section-heading">
              Our Sweet Creations
            </h2>

            <p className="text-muted">
              Delicious homemade treats for every occasion.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🎂
                </div>

                <h4>Customized Cakes</h4>

                <p>
                  Beautifully designed cakes customized
                  to your favourite flavours, themes
                  and special occasions.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🧁
                </div>

                <h4>Cupcakes & Muffins</h4>

                <p>
                  Delicious little treats that bring
                  happiness to every celebration.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🍫
                </div>

                <h4>Brownies & Chocolates</h4>

                <p>
                  Rich, indulgent chocolate treats
                  crafted for every dessert lover.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🍪
                </div>

                <h4>Homemade Cookies</h4>

                <p>
                  Delightful homemade cookies,
                  perfect for gifting and everyday enjoyment.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🍰
                </div>

                <h4>Wedding & Celebration Cakes</h4>

                <p>
                  Elegant cakes designed to complement
                  your most memorable celebrations.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="baking-card">

                <div className="baking-service-icon">
                  🎁
                </div>

                <h4>Sweet Gift Hampers</h4>

                <p>
                  Thoughtfully arranged dessert hampers
                  for festivals, birthdays and special moments.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default Momking;
