"use client";

import { useState } from "react";

export default function EnquiryForm({ propertyId }: { propertyId: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertyId, name, phone, message }),
      });
      const json = await r.json();
      if (r.ok) { setStatus({ ok: true, text: `Callback requested (${json.id}). This is a demo, so nobody will call.` }); setName(""); setPhone(""); setMessage(""); }
      else setStatus({ ok: false, text: (json.errors ?? [json.error]).join("; ") });
    } finally { setBusy(false); }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h3>Request a callback</h3>
      <div><label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div><label>Mobile number</label><input value={phone} inputMode="tel" placeholder="98XXXXXXXX" onChange={(e) => setPhone(e.target.value)} /></div>
      <div><label>Message (optional)</label><textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} /></div>
      <button type="submit" disabled={busy}>{busy ? "Sending" : "Request callback"}</button>
      {status && <p className={status.ok ? "success" : "error"}>{status.text}</p>}
    </form>
  );
}
