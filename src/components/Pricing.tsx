import { useNavigate } from "react-router-dom";
import "./Pricing.css";

function Pricing() {
  const navigate = useNavigate();

  const goToCheckout = (plan: string, price: number) => {
    navigate(`/checkout?plan=${plan}&price=${price}`);
  };

  return (
    <section className="pricing-section">
      <div className="pricing-header">
        <h2>Pricing</h2>
        <p>Choose a plan that fits your needs.</p>
      </div>

      <div className="pricing-grid">

        <div className="pricing-card">
          <h3>Free</h3>
          <h1>$0</h1>
          <p>/month</p>

          <ul>
            <li>1 project</li>
            <li>Email support</li>
            <li>Basic features</li>
          </ul>

          <button onClick={() => goToCheckout("Free", 0)}>
            Buy Now
          </button>
        </div>

        <div className="pricing-card featured">
          <h3>Pro</h3>
          <h1>$29</h1>
          <p>/month</p>

          <ul>
            <li>10 projects</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
          </ul>

          <button onClick={() => goToCheckout("Pro", 29)}>
            Buy Now
          </button>
        </div>

        <div className="pricing-card">
          <h3>Enterprise</h3>
          <h1>$99</h1>
          <p>/month</p>

          <ul>
            <li>Unlimited projects</li>
            <li>Dedicated support</li>
            <li>Custom integrations</li>
          </ul>

          <button onClick={() => goToCheckout("Enterprise", 99)}>
            Buy Now
          </button>
        </div>

      </div>
    </section>
  );
}

export default Pricing;