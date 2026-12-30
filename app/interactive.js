"use client";

import { ArrowUpRight, CaretDown } from "@phosphor-icons/react";

const findings = [
  {
    time: "00:42",
    title: "A quote loses its context in the trailer",
    status: "Needs context",
    tone: "amber",
    evidence: "The full interview includes a line that limits the story to the guest’s own neighbourhood. The trailer removes it, making the statement sound like a claim about an entire community.",
    action: "Keep the preceding line in the cut and caption the clip as the guest’s personal account.",
  },
  {
    time: "03:18",
    title: "A repost is presented as footage from this week",
    status: "Unverified",
    tone: "red",
    evidence: "The repost gives no date or source. An earlier upload shows the same frames, but the original recording date and location are still unclear.",
    action: "Remove the date claim. Hold the footage until the original source and location can be verified.",
  },
  {
    time: "06:05",
    title: "A number matches the underlying table",
    status: "Supported",
    tone: "green",
    evidence: "The number in the script matches the table cited in the production notes. The table covers one district and one reporting year.",
    action: "Name the district and year on screen and link to the original table in the description.",
  },
];

export function SampleReport() {
  return (
    <div className="sample">
      <div className="sample-heading">
        <div><p className="eyebrow">Illustrative review</p><h3>Guest interview &amp; trailer</h3></div>
        <span className="sample-count">3 findings</span>
      </div>
      {findings.map(({ time, title, status, tone, evidence, action }, index) => (
        <details key={time} name="sample-findings" open={index === 0}>
          <summary>
            <span className="timestamp">{time}</span>
            <span className="finding-title">{title}</span>
            <span className={"status " + tone}>{status}</span>
            <CaretDown className="chevron" size={14} aria-hidden="true" />
          </summary>
          <div className="finding-body">
            <p>{evidence}</p>
            <p className="suggestion"><strong>Suggested edit</strong> {action}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "chhatreayush1@gmail.com";

export function ContactForm() {
  function composeEmail(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = [
      "Hi Before Cut,",
      "",
      String(fields.get("message")).trim(),
      "",
      "Channel: " + String(fields.get("channel")).trim(),
      "Name: " + String(fields.get("name")).trim(),
    ].join("\n");
    const subject = "Content review enquiry";

    if (event.nativeEvent.submitter?.value === "email-app") {
      const mailto = "mailto:" + contactEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.assign(mailto);
      return;
    }

    const gmail = new URL("https://mail.google.com/mail/");
    gmail.search = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: contactEmail,
      su: subject,
      body,
    }).toString();
    window.location.assign(gmail.href);
  }

  return (
    <form className="contact-form" onSubmit={composeEmail}>
      <div className="form-pair">
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Channel name or link<input name="channel" required maxLength={300} /></label>
      </div>
      <label>What would you like us to review?<textarea name="message" required rows={4} maxLength={1500} /></label>
      <div className="form-actions">
        <button className="button primary" type="submit">Open Gmail draft <ArrowUpRight size={16} /></button>
        <button className="button outline" type="submit" value="email-app">Use another email app</button>
      </div>
    </form>
  );
}
