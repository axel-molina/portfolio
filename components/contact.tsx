"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, CircleCheck, Copy, Mail, MapPin, Send } from "lucide-react";
import { GithubMark, LinkedinMark } from "@/components/brand-icons";
import { useI18n } from "@/components/i18n";
import { useReveal } from "@/lib/use-reveal";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { dict } = useI18n();
  const reveal = useReveal();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(message: string) {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 3200);
  }

  function handleCopyEmail() {
    const email = dict.profile.email;

    function done() {
      setCopied(true);
      showToast(dict.ui.toast.emailCopied.replace("{email}", email));
    }

    function fallback() {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        done();
      } catch {
        showToast(dict.ui.toast.copyFallback.replace("{email}", email));
      }
      document.body.removeChild(textarea);
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).then(done, fallback);
    } else {
      fallback();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.company || sending) return;
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      showToast(dict.ui.toast.fillAll);
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      showToast(dict.ui.toast.badEmail);
      document.getElementById("fEmail")?.focus();
      return;
    }

    setSending(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(dict.profile.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `${dict.ui.contact.subjectPrefix} ${name}`,
            _replyto: email,
            _template: "table",
            _captcha: "false",
            _honey: form.company,
          }),
        }
      );
      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean;
      } | null;
      // FormSubmit's AJAX endpoint returns success as the string "true", not a boolean.
      if (response.ok && (data?.success === true || data?.success === "true")) {
        setForm({ name: "", email: "", message: "", company: "" });
        showToast(dict.ui.toast.sent);
      } else {
        showToast(dict.ui.toast.sendError.replace("{email}", dict.profile.email));
      }
    } catch {
      showToast(dict.ui.toast.sendError.replace("{email}", dict.profile.email));
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contacto">
      <div className="container">
        <div className="contact-wrap">
          <div className="contact-info">
            <div className="contact-intro">
              <motion.div {...reveal()}>
                <span className="eyebrow">
                  <i />
                  {dict.ui.contact.eyebrow}
                </span>
                <p className="sec-sub">{dict.ui.contact.sub}</p>
              </motion.div>
              <motion.div className="contact-avatar-wrap" {...reveal(80)}>
                <Image
                  className="contact-avatar"
                  src={dict.contactAvatar.src}
                  alt={dict.contactAvatar.alt}
                  width={dict.contactAvatar.width}
                  height={dict.contactAvatar.height}
                  sizes="(max-width: 960px) 120px, 170px"
                />
              </motion.div>
            </div>
            <motion.div className="contact-list" {...reveal(60)}>
              <div className="crow">
                <span className="ic">
                  <Mail aria-hidden="true" />
                </span>
                <span className="txt">
                  <span className="lbl">{dict.ui.contact.labels.email}</span>
                  <br />
                  <span className="val">{dict.profile.email}</span>
                </span>
                <button
                  className="copy"
                  type="button"
                  aria-label={dict.ui.contact.copyEmail}
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                </button>
              </div>
              <a
                className="crow"
                href={dict.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ic">
                  <LinkedinMark />
                </span>
                <span className="txt">
                  <span className="lbl">{dict.ui.contact.labels.linkedin}</span>
                  <br />
                  <span className="val">{dict.ui.contact.values.linkedin}</span>
                </span>
              </a>
              <a
                className="crow"
                href={dict.profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ic">
                  <GithubMark />
                </span>
                <span className="txt">
                  <span className="lbl">{dict.ui.contact.labels.github}</span>
                  <br />
                  <span className="val">{dict.ui.contact.values.github}</span>
                </span>
              </a>
              <div className="crow">
                <span className="ic">
                  <MapPin aria-hidden="true" />
                </span>
                <span className="txt">
                  <span className="lbl">{dict.ui.contact.labels.location}</span>
                  <br />
                  <span className="val">{dict.ui.contact.values.location}</span>
                </span>
              </div>
            </motion.div>
          </div>

          <motion.form
            className="form"
            id="contactForm"
            noValidate
            onSubmit={handleSubmit}
            {...reveal(80)}
          >
            <div className="field">
              <label htmlFor="fName">{dict.ui.form.name}</label>
              <input
                id="fName"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder={dict.ui.form.placeholders.name}
                value={form.name}
                onChange={(event) =>
                  setForm((previous) => ({ ...previous, name: event.target.value }))
                }
              />
            </div>
            <div className="field">
              <label htmlFor="fEmail">{dict.ui.form.email}</label>
              <input
                id="fEmail"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={dict.ui.form.placeholders.email}
                value={form.email}
                onChange={(event) =>
                  setForm((previous) => ({ ...previous, email: event.target.value }))
                }
              />
            </div>
            <div className="field">
              <label htmlFor="fMsg">{dict.ui.form.message}</label>
              <textarea
                id="fMsg"
                name="message"
                required
                placeholder={dict.ui.form.placeholders.message}
                value={form.message}
                onChange={(event) =>
                  setForm((previous) => ({ ...previous, message: event.target.value }))
                }
              />
            </div>
            {/* Honeypot: kept renderable off-screen (see .hp in globals.css) so
                bots fill it; handleSubmit discards the submission if company is set. */}
            <input
              className="hp"
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.company}
              onChange={(event) =>
                setForm((previous) => ({ ...previous, company: event.target.value }))
              }
            />
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? dict.ui.form.sending : dict.ui.form.submit}
              <Send aria-hidden="true" />
            </button>
            <p className="form-note">
              {dict.ui.form.note.replace("{email}", dict.profile.email)}
            </p>
          </motion.form>
        </div>
      </div>
      <div
        className={`toast${toastVisible ? " show" : ""}`}
        role="status"
        aria-live="polite"
      >
        <CircleCheck aria-hidden="true" />
        <span>{toastMessage}</span>
      </div>
    </section>
  );
}
