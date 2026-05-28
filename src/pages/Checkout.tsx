import "./Checkout.css";
import { useSearchParams } from "react-router-dom";

function Checkout() {

  const [searchParams] = useSearchParams();

  const plan = searchParams.get("plan");
  const price = searchParams.get("price");

  return (
    <div className="checkout-page">
      <div className="checkout-wrapper">

        <div className="checkout-left">

          <h1>Checkout Form</h1>

          <p>
            You selected the <strong>{plan}</strong> plan
            {plan === "Free" && " cheap bastard"}.
          </p>

          <form className="checkout-form">

            <div className="row">
              <input type="text" placeholder="First name" />
              <input type="text" placeholder="Last name" />
            </div>

            <input type="email" placeholder="Email" />

            <input type="text" placeholder="Address" />

            <div className="row">
              <input type="text" placeholder="Country" />
              <input type="text" placeholder="State" />
            </div>

            <div className="row">
              <input type="text" placeholder="Zip" />
              <input type="text" placeholder="Phone" />
            </div>

            <hr />

            <h3>Payment</h3>

            <input type="text" placeholder="Name on card" />

            <input type="text" placeholder="Card number" />

            <div className="row">
              <input type="text" placeholder="Expiration" />
              <input type="text" placeholder="CVV" />
            </div>

            <button type="submit">
              Pay ${price}
            </button>

          </form>
        </div>

        <div className="checkout-right">

          <h2>Your Cart</h2>

          <div className="cart-item">
            <span>{plan} Plan</span>
            <strong>${price}</strong>
          </div>

          <div className="cart-total">
            <span>Total</span>
            <strong>${price}</strong>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;