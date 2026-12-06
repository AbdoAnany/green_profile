import { FormEvent, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { portfolio } from "@/data/portfolio";

export function SiteContact() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email) {
      setError("Name and email are required.");
      return;
    }
    if (message.length < 8) {
      setError("Message needs at least 8 characters.");
      return;
    }

    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website: form.website,
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        throw new Error(payload?.error || "Could not send the message.");
      }
      toast({
        title: "Message sent",
        description: "I’ll reply to this address.",
      });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch (err) {
      const description =
        err instanceof Error
          ? err.message
          : "Could not send the message. Email me directly.";
      setError(description);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="site-section">
      <div className="site-wrap site-contact">
        <div>
          <h2>Let’s build something that works at scale.</h2>
          <p className="site-section__intro">
            Senior Flutter / mobile roles, production systems, and teams that
            ship.
          </p>
          <ul className="site-links">
            <li>
              <a className="site-btn site-btn--solid" href={portfolio.mailto}>
                {portfolio.email}
              </a>
            </li>
            <li>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={portfolio.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                CV
              </a>
            </li>
            <li>
              <a
                href={portfolio.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <form className="site-form" onSubmit={onSubmit} noValidate>
          <div hidden aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              minLength={8}
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
          </label>
          {error && (
            <p className="site-form__error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
