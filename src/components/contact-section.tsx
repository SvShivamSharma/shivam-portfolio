
"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    ArrowDownToLine,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Code2,
    Globe,
    LoaderCircle,
    Mail,
    MessageCircle,
    Send,
    ShieldCheck,
    Sparkles,
    X,
  } from "lucide-react";
interface SocialLink {
  platform?: string;
  url?: string;
}

interface ContactSectionProps {
  email?: string;
  resumeUrl?: string;
  socialLinks?: SocialLink[];
}
function getSocialIcon(platform = "") {
    const value = platform.toLowerCase();
  
    if (value.includes("github")) return Code2;
    if (value.includes("linkedin")) return Globe;
    if (value.includes("instagram")) return Globe;
    if (value.includes("mail")) return Mail;
  
    return Globe;
  }

export default function ContactSection({
  email,
  resumeUrl,
  socialLinks = [],
}: ContactSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Message sent! Thank you for reaching out. I'll get back to you soon.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function closeForm() {
    if (isSubmitting) return;
    setIsOpen(false);
    setStatus(null);
  }

  const validSocialLinks = socialLinks.filter(
    (social) =>
      social.url &&
      social.platform &&
      /^https?:\/\//i.test(social.url)
  );

  return (
    <>
      <section id="contact" className="contact-ultimate">
        <div className="contact-orb contact-orb-one" />
        <div className="contact-orb contact-orb-two" />
        <div className="contact-orb contact-orb-three" />
        <div className="contact-grid-pattern" />

        <div className="contact-content">
          <motion.div
            className="contact-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-eyebrow-dot" />
            OPEN TO OPPORTUNITIES & COLLABORATION
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </motion.h2>

          <motion.p
            className="contact-description"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Whether it's an engineering opportunity, an interesting
            collaboration, or simply a conversation about technology,
            I'd love to hear from you.
          </motion.p>

          <motion.div
            className="contact-actions"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.button
              type="button"
              className="contact-primary-button"
              onClick={() => {
                setStatus(null);
                setIsOpen(true);
              }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={18} />
              Contact me
              <ArrowUpRight size={17} />
            </motion.button>

            {resumeUrl && (
              <motion.a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="contact-resume-button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
              >
                <ArrowDownToLine size={17} />
                Download resume
              </motion.a>
            )}
          </motion.div>

          <motion.div
            className="contact-social-area"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="contact-social-heading">
              <span>FIND ME AROUND THE WEB</span>
              <span className="contact-social-line" />
            </div>

            <div className="contact-social-links">
              {validSocialLinks.map((social, index) => {
                const Icon = getSocialIcon(social.platform);

                return (
                  <motion.a
                    key={`${social.platform}-${index}`}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-link"
                    aria-label={social.platform}
                    title={social.platform}
                    whileHover={{ y: -5, scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Icon size={19} />
                    <span>{social.platform}</span>
                    <ArrowUpRight
                      size={12}
                      className="contact-social-arrow"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {email && (
            <motion.a
              href={`mailto:${email}`}
              className="contact-email-direct"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Mail size={15} />
              {email}
              <ArrowUpRight size={13} />
            </motion.a>
          )}
        </div>

        <div className="contact-bottom">
          <span>
            <Code2 size={14} />
            BUILT WITH CURIOSITY & CODE
          </span>
          <span>THANK YOU FOR VISITING</span>
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="contact-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeForm();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-form-title"
              className="contact-modal"
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="contact-modal-top">
                <div className="contact-modal-brand">
                  <span className="contact-modal-icon">
                    <Send size={19} />
                  </span>
                  <span>LET'S CONNECT</span>
                </div>

                <button
                  type="button"
                  className="contact-modal-close"
                  onClick={closeForm}
                  disabled={isSubmitting}
                  aria-label="Close contact form"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="contact-modal-heading">
                <span className="contact-modal-kicker">
                  <Sparkles size={14} />
                  YOUR NEXT CONVERSATION STARTS HERE
                </span>

                <h3 id="contact-form-title">
                  Send me a <span>message.</span>
                </h3>

                <p>
                  Tell me a little about what you have in mind.
                  I'll get back to you as soon as I can.
                </p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <label className="contact-field">
                    <span>Name <b>*</b></span>
                    <input
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      autoComplete="name"
                      maxLength={100}
                      required
                    />
                  </label>

                  <label className="contact-field">
                    <span>Email <b>*</b></span>
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={254}
                      required
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span>Subject <b>*</b></span>
                  <input
                    name="subject"
                    type="text"
                    placeholder="What would you like to discuss?"
                    maxLength={150}
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Message <b>*</b></span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Write your message here..."
                    maxLength={5000}
                    required
                  />
                </label>

                <div className="contact-honeypot" aria-hidden="true">
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                {status && (
                  <motion.div
                    className={`contact-form-status ${status.type}`}
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <ShieldCheck size={18} />
                    )}
                    <span>{status.message}</span>
                  </motion.div>
                )}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle className="contact-spinner" size={18} />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send message
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>

                <div className="contact-form-privacy">
                  <ShieldCheck size={14} />
                  Your details are used only to respond to your enquiry.
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
