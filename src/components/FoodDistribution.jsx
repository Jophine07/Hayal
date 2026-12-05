
import "../Css/FoodDistribution.css";
import { Link } from "react-router-dom";

const FoodDistribution = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className="food-hero">

        <Link to="/" className="food-back-btn">
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>

        <div className="food-hero-overlay">

          <div className="container text-center text-white">

            <h1 className="food-hero-title">
              Premium Food Distribution
            </h1>

            <p className="food-hero-subtitle">
              Healthy Meals. Balanced Nutrition. Convenient Delivery.
              Designed for Your Busy Lifestyle.
            </p>

            <button className="btn food-btn btn-lg">
              Explore Meal Plans
            </button>

            <div className="food-delivery-badge mt-4">
              🚚 Home Delivery Available
            </div>

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section className="about-food py-5">

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <img
                src="/food-about.jpg"
                className="img-fluid rounded-4 shadow"
                alt="Premium Healthy Meals"
              />

            </div>

            <div className="col-lg-6 mt-4 mt-lg-0">

              <h2 className="food-section-heading">
                Healthy Eating Made Convenient
              </h2>

              <p className="food-section-text">

                At <strong>Hayal Events</strong>, we believe
                a busy lifestyle should never come at the
                cost of healthy eating.

              </p>

              <p className="food-section-text">

                Our Premium Food Distribution service
                provides healthy, dietitian-guided meals
                designed around your lifestyle,
                nutritional needs and wellness goals.

              </p>

              <p className="food-section-text">

                With personalized diet consultations,
                regular follow-ups and convenient home
                delivery, we help you stay consistent
                with your healthy eating routine.

              </p>

              <button className="btn food-btn mt-3">
                Contact Our Team
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="food-services py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="food-section-heading">
              Our Premium Food Services
            </h2>

            <p className="text-muted">
              A convenient approach to healthy eating
              and balanced nutrition.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  🥗
                </div>

                <h4>Healthy Balanced Meals</h4>

                <p>
                  Nutritious meals designed to support
                  balanced eating and everyday wellness.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  👩‍⚕️
                </div>

                <h4>Dietitian-Guided Nutrition</h4>

                <p>
                  Meal planning guided by dietary
                  recommendations and individual
                  nutritional requirements.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  📋
                </div>

                <h4>Personalized Meal Plans</h4>

                <p>
                  Customized meal plans based on
                  your lifestyle, food preferences
                  and personal wellness goals.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  💼
                </div>

                <h4>Meals for Busy Professionals</h4>

                <p>
                  Convenient and healthy meal solutions
                  designed for individuals with
                  demanding work schedules.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  📈
                </div>

                <h4>Regular Diet Follow-Ups</h4>

                <p>
                  Ongoing nutrition guidance and
                  follow-ups to help you stay on track
                  with your wellness goals.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div className="food-card">

                <div className="food-service-icon">
                  🚚
                </div>

                <h4>Home Delivery</h4>

                <p>
                  Enjoy convenient meal delivery
                  to your doorstep, saving time
                  and simplifying your daily routine.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="food-process py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="food-section-heading">
              How It Works
            </h2>

            <p className="text-muted">
              Your journey towards convenient healthy eating.
            </p>

          </div>

          <div className="row g-4 text-center">

            <div className="col-md-3">

              <div className="food-step-number">01</div>

              <h5>Consultation</h5>

              <p>
                Discuss your dietary needs and wellness
                goals with our dietitian.
              </p>

            </div>

            <div className="col-md-3">

              <div className="food-step-number">02</div>

              <h5>Personalized Plan</h5>

              <p>
                Get a meal plan tailored to your
                lifestyle and preferences.
              </p>

            </div>

            <div className="col-md-3">

              <div className="food-step-number">03</div>

              <h5>Meal Delivery</h5>

              <p>
                Receive your meals conveniently
                at your doorstep.
              </p>

            </div>

            <div className="col-md-3">

              <div className="food-step-number">04</div>

              <h5>Regular Follow-Up</h5>

              <p>
                Review your progress and adjust
                your meal plan when required.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="food-cta py-5">

        <div className="container text-center">

          <h2>
            Take the First Step Towards Healthy Eating
          </h2>

          <p>
            Let us simplify your meals while you focus
            on what matters most.
          </p>

          <button className="btn food-btn btn-lg">
            Get Started Today
          </button>

          <Link
            to="/dietitian"
            className="btn btn-outline-light btn-lg ms-md-3 mt-3 mt-md-0"
          >
            Meet Our Dietitian
          </Link>

        </div>

      </section>

    </>
  );
};

export default FoodDistribution;
