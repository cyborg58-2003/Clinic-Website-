import { useState, type FormEvent } from "react";
import { User, Phone, Calendar, Send } from "lucide-react";
import { C } from "../lib/constants";

export function AppointmentForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setError("Please enter your name (2–80 characters).");
      return;
    }
    if (!/^[+0-9()\-\s]{7,20}$/.test(trimmedPhone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!date) {
      setError("Please choose a preferred date.");
      return;
    }
    if (trimmedMsg.length > 500) {
      setError("Message must be 500 characters or less.");
      return;
    }

    const text =
      `New Appointment Request%0A` +
      `Name: ${encodeURIComponent(trimmedName)}%0A` +
      `Phone: ${encodeURIComponent(trimmedPhone)}%0A` +
      `Preferred Date: ${encodeURIComponent(date)}%0A` +
      (trimmedMsg ? `Message: ${encodeURIComponent(trimmedMsg)}` : "");

    window.open(`https://wa.me/923415555223?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setName("");
    setPhone("");
    setDate("");
    setMessage("");
  }

  const inputStyle = {
    width: "100%",
    backgroundColor: C.white,
    border: `1px solid ${C.border}`,
    borderRadius: 10,
    padding: "10px 12px 10px 38px",
    fontSize: 14,
    color: C.textDark,
    outline: "none",
  } as const;

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="appointment-form-heading"
      noValidate
      className="mt-8 dfj-card"
      style={{
        backgroundColor: C.white,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: 24,
      }}
    >
      <h3
        id="appointment-form-heading"
        style={{ fontSize: 16, fontWeight: 700, color: C.textDark }}
      >
        Request an Appointment
      </h3>
      <p className="mt-1" style={{ fontSize: 13, color: C.textMuted }}>
        Send your details and we'll confirm via WhatsApp.
      </p>

      <div className="mt-4 flex flex-col gap-3">
        <div>
          <label htmlFor="apt-name" className="sr-only">
            Your Name
          </label>
          <div className="relative">
            <User
              size={16}
              color={C.rose}
              aria-hidden="true"
              style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              id="apt-name"
              name="name"
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="apt-phone" className="sr-only">
            Phone Number
          </label>
          <div className="relative">
            <Phone
              size={16}
              color={C.rose}
              aria-hidden="true"
              style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              id="apt-phone"
              name="phone"
              type="tel"
              required
              maxLength={20}
              autoComplete="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="apt-date" className="sr-only">
            Preferred Date
          </label>
          <div className="relative">
            <Calendar
              size={16}
              color={C.rose}
              aria-hidden="true"
              style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              id="apt-date"
              name="date"
              type="date"
              required
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label htmlFor="apt-message" className="sr-only">
            Message
          </label>
          <textarea
            id="apt-message"
            name="message"
            rows={3}
            maxLength={500}
            placeholder="How can we help? (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              width: "100%",
              backgroundColor: C.white,
              border: `1px solid ${C.border}`,
              borderRadius: 10,
              padding: "10px 12px",
              fontSize: 14,
              color: C.textDark,
              outline: "none",
              resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </div>

        {error && (
          <div role="alert" style={{ fontSize: 13, color: "#B3261E" }}>
            {error}
          </div>
        )}
        {submitted && !error && (
          <div role="status" style={{ fontSize: 13, color: C.wa }}>
            Thanks! Your request was sent on WhatsApp. We'll be in touch shortly.
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg"
          style={{
            backgroundColor: C.primary,
            color: C.white,
            padding: "12px 20px",
            fontSize: 15,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
          }}
        >
          <Send size={16} aria-hidden="true" />
          Send Request
        </button>
      </div>
    </form>
  );
}
