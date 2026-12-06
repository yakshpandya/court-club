import Link from "next/link";

export default function CricketPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <div className="eyebrow">Rally & Wicket facilities</div>
        <h1>Cricket</h1>
        <p>Sharpen your batting and bowling in our practice nets, or bring your team together for a pitch session.</p>
        <Link className="button" href="/book">Book cricket</Link>
      </div></section>
      <section className="section wrap content-grid">
        <div className="panel"><h2>Choose your session</h2><ul className="list">
          <li>Practice nets for individual or team training</li><li>Full-pitch bookings for friendly matches</li>
          <li>Evening lighting available</li><li>Selected equipment available to rent</li>
        </ul></div>
        <div className="panel"><h2>Session rates</h2><p>Practice nets start at <strong>$40 / hour</strong>. Full-pitch sessions start at <strong>$80 / hour</strong>.</p><p>Contact us for team, league, and coaching packages.</p></div>
      </section>
    </>
  );
}