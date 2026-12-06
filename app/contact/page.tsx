export default function ContactPage() {
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <div className="eyebrow">We’d love to hear from you</div><h1>Contact</h1>
        <p>Questions about court bookings, memberships, coaching, or events? Get in touch.</p>
      </div></section>
      <section className="section wrap content-grid">
        <div className="panel"><h2>Visit the club</h2>
          <p><strong>Address</strong><br />123 Sports Way, Your City</p>
          <p><strong>Phone</strong><br />(555) 123-4567</p>
          <p><strong>Email</strong><br />hello@example.com</p>
          <p><strong>Hours</strong><br />Daily, 8:00 AM–9:00 PM</p>
        </div>
        <div className="panel"><h2>Send a message</h2>
          <form className="form">
            <label>Name<input name="name" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Message<textarea name="message" required /></label>
            <button className="button" type="button" onClick={() => alert("Connect this form to an email service before launch.")}>Send message</button>
          </form>
        </div>
      </section>
    </>
  );
}