"use client";
import { useState } from "react";
export default function Signup() {
  const [message, setMessage] = useState("");
  async function subscribe(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value;
    setMessage("Saving…");
    try {
      const res = await fetch("/subscribe", { method: "POST", body: email });
      if (!res.ok) throw Error();
      form.reset();
      setMessage("Thank you for subscribing!");
    } catch {
      setMessage("Unable to subscribe. Check your email and try again.");
    }
  }
  return (
    <section className="signup">
      <small>Newlatters</small>
      <h1>Stories and interviews</h1>
      <p>
        Subscribe to learn about new product features, the latest in technology,
        solutions, and updates.
      </p>
      <form onSubmit={subscribe}>
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="Enter your email"
          aria-label="Email"
        />
        <button disabled={message === "Saving…"}>Subscribe</button>
        <details>
          <summary>
            We care about your data in our <u>privacy policy</u>
          </summary>
          Your email is stored on this server for newsletter registration only.
        </details>
        <output>{message}</output>
      </form>
    </section>
  );
}
