import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-content">
          <div className="eyebrow">Your new favorite place to play</div>
          <h1>Make room for one more game.</h1>
          <p>
            Pickleball and cricket, under one roof. Book a court, bring your crew,
            and enjoy a welcoming sports club built for every skill level.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/book">Book a court</Link>
            <Link className="button-outline" href="/pricing">Explore pricing</Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Find your game</div>
            <h2>Two sports. One great club.</h2>
          </div>
          <p>Drop in for a quick session or make us part of your weekly routine.</p>
        </div>
        <div className="cards">
          <article className="sport-card">
            <h3>Pickleball</h3>
            <p>Bright, well-kept courts for casual rallies, competitive matches, and everything between.</p>
            <Link className="button" href="/pickleball">Explore pickleball</Link>
          </article>
          <article className="sport-card">
            <h3>Cricket</h3>
            <p>Practice nets and pitch bookings for focused training, team sessions, and friendly games.</p>
            <Link className="button" href="/cricket">Explore cricket</Link>
          </article>
        </div>
      </section>

      <section className="section perks">
        <div className="wrap">
          <div className="section-heading">
            <div><div className="eyebrow">More than a court</div><h2>Made for good days.</h2></div>
          </div>
          <div className="perk-grid">
            <article className="perk"><h3>Easy online booking</h3><p>Choose your sport, court, and time in just a few steps.</p></article>
            <article className="perk"><h3>Play after work</h3><p>Evening lighting helps you fit a game into a busy schedule.</p></article>
            <article className="perk"><h3>All levels welcome</h3><p>Join a clinic, bring a friend, or book a session with your team.</p></article>
          </div>
        </div>
      </section>
    </>
  );
}
