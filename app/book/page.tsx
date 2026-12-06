"use client";

import { useMemo, useState } from "react";

const courts = [
  { id: "pb-1", name: "Pickleball Court 1", price: 25 },
  { id: "pb-2", name: "Pickleball Court 2", price: 25 },
  { id: "pb-3", name: "Pickleball Court 3", price: 25 },
  { id: "cr-net", name: "Cricket Practice Net", price: 40 },
  { id: "cr-pitch", name: "Cricket Full Pitch", price: 80 },
];
const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

export default function BookPage() {
  const [courtId, setCourtId] = useState(courts[0].id);
  const [duration, setDuration] = useState(1);
  const [message, setMessage] = useState("");
  const selectedCourt = useMemo(() => courts.find((court) => court.id === courtId)!, [courtId]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const form = new FormData(event.currentTarget);
    const payload = {
      courtId,
      date: String(form.get("date")),
      time: String(form.get("time")),
      duration,
      name: String(form.get("name")),
      email: String(form.get("email")),
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      setMessage(response.ok
        ? `Demo booking confirmed. Reference: ${result.id}. Total: $${selectedCourt.price * duration}.`
        : result.error || "Unable to make the booking.");
      if (response.ok) event.currentTarget.reset();
    } catch {
      setMessage("Could not reach the booking service. Please try again.");
    }
  }

  return (
    <>
      <section className="page-hero"><div className="wrap">
        <div className="eyebrow">Save your spot</div><h1>Book a court</h1>
        <p>Select a facility and time. This starter site demonstrates the booking flow; it does not take payment.</p>
      </div></section>
      <section className="section wrap">
        <div className="panel" style={{ maxWidth: 680, margin: "auto" }}>
          <form className="form" onSubmit={submit}>
            <label>Court
              <select value={courtId} onChange={(event) => setCourtId(event.target.value)}>
                {courts.map((court) => <option key={court.id} value={court.id}>{court.name} — ${court.price}/hour</option>)}
              </select>
            </label>
            <label>Date<input name="date" type="date" required min={new Date().toISOString().slice(0, 10)} /></label>
            <label>Start time<select name="time">{times.map((time) => <option key={time}>{time}</option>)}</select></label>
            <label>Duration<select value={duration} onChange={(event) => setDuration(Number(event.target.value))}>
              {[1, 2, 3].map((hours) => <option key={hours} value={hours}>{hours} hour{hours > 1 ? "s" : ""}</option>)}
            </select></label>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <p><strong>Estimated total: ${selectedCourt.price * duration}</strong></p>
            <button className="button" type="submit">Request booking</button>
            {message && <div className="notice" role="status">{message}</div>}
          </form>
        </div>
      </section>
    </>
  );
}