import Link from "next/link";

export default function PickleballPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <div className="eyebrow">Rally & Wicket facilities</div>
        <h1>Pickleball</h1>
        <p>Get on court for a friendly first game, a regular doubles match, or focused practice. Paddle rentals are available at the front desk.</p>
        <Link className="button" href="/book">Book pickleball</Link>
      </div></section>
      <section className="section wrap content-grid">
        <div className="panel"><h2>Our courts</h2><ul className="list">
          <li>Three dedicated courts</li><li>Standard 20 × 44 ft playing area</li>
          <li>Hard-court surface and evening lighting</li><li>Paddles and balls available to rent</li>
        </ul></div>
        <div className="panel"><h2>First time playing?</h2><p>Pickleball is easy to learn and fun at any level. We recommend comfortable court shoes and arriving a few minutes early to check in.</p><p><strong>From $25 per court / hour</strong></p></div>
      </section>
    </>
  );
}