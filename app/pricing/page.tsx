import Link from "next/link";

const plans = [
  { title: "Pay as you play", price: "From $25 / hour", text: "Flexible court bookings with no membership required." },
  { title: "Monthly member", price: "$79 / month", text: "Member discounts on court time and access to club events." },
  { title: "Annual member", price: "$699 / year", text: "Our best value, with priority booking and member benefits." },
];

export default function PricingPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <div className="eyebrow">Straightforward rates</div><h1>Pricing</h1>
        <p>Choose a flexible booking or ask us about membership options. Rates shown are sample prices and can be updated for your facility.</p>
      </div></section>
      <section className="section wrap">
        <div className="price-grid">{plans.map((plan) => (
          <article className="price-card" key={plan.title}>
            <h2>{plan.title}</h2><div className="price">{plan.price}</div>
            <p>{plan.text}</p><Link className="button" href="/book">Book now</Link>
          </article>
        ))}</div>
      </section>
    </>
  );
}