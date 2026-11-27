
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { profile } from "@/lib/data";
import "./Contact.css";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(200),
  enquiryType: z.string().min(1, "Please select an enquiry type"),
  company: z.string().max(150).optional(),
  subject: z.string().trim().min(3, "Add a short subject").max(150),
  message: z.string().trim().min(10, "Please add a little more detail").max(5000),
});

type FormValues = z.infer<typeof schema>;

function useChennaiTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };

    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return time;
}

export default function Contact() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const localTime = useChennaiTime();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      enquiryType: "",
      company: "",
      subject: "",
      message: "",
    },
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  const submit = async (data: FormValues) => {
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message.");
      }

      setStatus("success");
      reset();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email me directly."
      );
    }
  };

  // Update this number if your WhatsApp number changes.
  const whatsappNumber = "916383996274";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Selva, I visited your portfolio and would like to connect."
  )}`;

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-glow contact-glow-one" />
      <div className="contact-glow contact-glow-two" />

      <div className="section-kicker contact-kicker">
        <span>05 / GET IN TOUCH</span>
        <span>LET'S CREATE SOMETHING MEANINGFUL</span>
      </div>

      <div className="contact-hero">
        <div className="contact-hero-copy">
          <p className="eyebrow">
            <Sparkles size={14} />
            HAVE A ROLE, PRODUCT OR IDEA IN MIND?
          </p>

          <h2>
            Let's build
            <br />
            something <em>remarkable.</em>
          </h2>

          <p className="contact-intro">
            I'm always interested in meaningful opportunities, ambitious
            products and people who care about building great digital
            experiences.
          </p>

          <a href={`mailto:${profile.email}`} className="contact-email">
            {profile.email}
            <ArrowUpRight size={19} />
          </a>

          <div className="contact-hero-actions">
            <button
              className="contact-copy-button"
              type="button"
              onClick={copyEmail}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied
                ? "COPIED"
                : copyError
                  ? "COPY UNAVAILABLE"
                  : "COPY EMAIL"}
            </button>

            <a
              className="contact-resume-button"
              href="/selvaganapathy-resume.pdf"
              download="Selvaganapathy-K-Resume.pdf"
            >
              <ArrowDownToLine size={15} />
              DOWNLOAD RESUME
            </a>
          </div>
        </div>

        <div className="contact-hero-side">
          <div className="contact-availability">
            <span className="availability-dot" />
            <span>OPEN TO OPPORTUNITIES</span>
          </div>

          <div className="contact-side-line" />

          <p className="contact-side-label">CURRENTLY BASED IN</p>
          <h3>Chennai, India</h3>
          <p className="contact-side-description">
            Available for remote opportunities and meaningful collaborations.
          </p>

          <div className="contact-side-time">
            <span>LOCAL TIME</span>
            <strong>{localTime} IST</strong>
          </div>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-details">
          <p className="eyebrow">LET'S START A CONVERSATION</p>
          <h3 className="contact-form-heading">
            Tell me what
            <br />
            you're thinking.
          </h3>

          <p className="contact-details-description">
            Whether you're hiring, planning a website, or exploring a
            collaboration, share a little context and I'll get back to you.
          </p>

          <div className="contact-social-links">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
              <span>LINKEDIN</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={18} />
              <span>GITHUB</span>
              <ArrowUpRight size={15} />
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact me on WhatsApp"
            >
              <MessageCircle size={18} />
              <span>WHATSAPP</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="contact-note">
            <Mail size={17} />
            <div>
              <strong>PREFER EMAIL?</strong>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit(submit)}
          noValidate
        >
          <div className="contact-form-top">
            <span>01 — YOUR DETAILS</span>
            <span>ALL FIELDS REQUIRED EXCEPT COMPANY</span>
          </div>

          <div className="form-row">
            <label className="contact-field">
              <span>YOUR NAME</span>
              <input
                {...register("name")}
                autoComplete="name"
                placeholder="Your full name"
                aria-invalid={!!errors.name}
              />
              {errors.name && <small>{errors.name.message}</small>}
            </label>

            <label className="contact-field">
              <span>EMAIL ADDRESS</span>
              <input
                {...register("email")}
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={!!errors.email}
              />
              {errors.email && <small>{errors.email.message}</small>}
            </label>
          </div>

          <label className="contact-field">
            <span>WHAT WOULD YOU LIKE TO DISCUSS?</span>
            <select
              {...register("enquiryType")}
              defaultValue=""
              aria-invalid={!!errors.enquiryType}
            >
              <option value="" disabled>
                Select enquiry type
              </option>
              <option value="Full-time job opportunity">
                Full-time job opportunity
              </option>
              <option value="Freelance project">Freelance project</option>
              <option value="Website development">Website development</option>
              <option value="Technical collaboration">
                Technical collaboration
              </option>
              <option value="Other enquiry">Other enquiry</option>
            </select>
            {errors.enquiryType && (
              <small>{errors.enquiryType.message}</small>
            )}
          </label>

          <label className="contact-field">
            <span>COMPANY / ORGANISATION (OPTIONAL)</span>
            <input
              {...register("company")}
              autoComplete="organization"
              placeholder="Company name"
            />
            {errors.company && <small>{errors.company.message}</small>}
          </label>

          <label className="contact-field">
            <span>SUBJECT</span>
            <input
              {...register("subject")}
              placeholder="A short subject for your message"
              aria-invalid={!!errors.subject}
            />
            {errors.subject && <small>{errors.subject.message}</small>}
          </label>

          <label className="contact-field">
            <span>YOUR MESSAGE</span>
            <textarea
              {...register("message")}
              rows={5}
              placeholder="Tell me a little about the role, project or idea..."
              aria-invalid={!!errors.message}
            />
            {errors.message && <small>{errors.message.message}</small>}
          </label>

          <div className="contact-submit-row">
            <p>I'll review your message and get back to you.</p>
            <button
              className="contact-submit-button"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              {isSubmitting ? (
                <span className="contact-spinner" />
              ) : (
                <Send size={16} />
              )}
            </button>
          </div>

          {status === "success" && (
            <p className="contact-form-success" role="status">
              <Check size={17} />
              Your message has been sent successfully. Thank you for reaching
              out!
            </p>
          )}

          {status && status !== "success" && (
            <p className="contact-form-error" role="alert">
              {status}
            </p>
          )}
        </form>
      </div>

      <footer className="contact-footer">
        <a className="contact-brand" href="#top" aria-label="Back to top">
          SK<span>.</span>
        </a>

        <span className="contact-footer-copy">
          DESIGNED & BUILT WITH INTENTION · © {new Date().getFullYear()}
        </span>

        <span className="contact-footer-time">
          CHENNAI · {localTime} IST
        </span>

        <a className="contact-back-top" href="#top">
          BACK TO TOP ↑
        </a>
      </footer>
    </section>
  );
}
