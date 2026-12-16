import { useState } from "react";

export default function Enquiry() {
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  const email =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@afterform.studio";
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        const body = [data.name, data.email, data.brief].join("\n\n");
        setDraft(body);
        setStatus("Sending…");
        try {
          const response = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
          });
          if (response.status === 501) {
            setStatus(
              "Your draft is ready. Send it from your email app or copy the text below.",
            );
            window.location.href =
              "mailto:" +
              email +
              "?subject=Project%20enquiry&body=" +
              encodeURIComponent(body);
          } else if (response.ok)
            setStatus("Thanks, your enquiry was received.");
          else throw Error();
        } catch {
          setStatus(
            "We couldn’t send this. Please email " + email + " directly.",
          );
        }
      }}
    >
      <div className="label">Project enquiry</div>
      <h2>Let’s talk</h2>
      <label>
        Your name
        <input
          required
          name="name"
          autoComplete="name"
          pattern=".*\S.*"
          maxLength={100}
        />
      </label>
      <label>
        Email address
        <input
          required
          type="email"
          autoComplete="email"
          name="email"
          maxLength={200}
        />
      </label>
      <label>
        What are you planning?
        <textarea
          required
          name="brief"
          rows={3}
          maxLength={1200}
          onChange={(e) =>
            e.currentTarget.setCustomValidity(
              e.target.value.trim() ? "" : "Please add a brief.",
            )
          }
        />
      </label>
      <button
        className="pill"
        disabled={status === "Sending…" || status.startsWith("Thanks")}
      >
        {status === "Sending…" ? status : "Send enquiry ↗"}
      </button>
      <p role="status">{status}</p>
      {status.startsWith("Your") && (
        <>
          <a className="underline" href={"mailto:" + email}>
            {email}
          </a>
          <textarea aria-label="Email draft" readOnly value={draft} />
        </>
      )}
    </form>
  );
}
