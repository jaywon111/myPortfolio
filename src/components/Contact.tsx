"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, MessageCircle, Twitter, Send } from "lucide-react";

const socials = [
  { icon: <Github size={18} />, href: "https://github.com/jaywon111", label: "GitHub" },
  { icon: <MessageCircle size={18} />, href: "https://wa.me/message/GV3KVX743I2FC1", label: "WhatsApp" },
  { icon: <Twitter size={18} />, href: "https://x.com/jay1isagod", label: "X" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/xaenjrzz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        window.location.href = "/thank-you";
      } else {
        alert("Something went wrong. Please try again.");
        setSending(false);
      }
    } catch {
      alert("Something went wrong. Please try again.");
      setSending(false);
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-[#241002]/40 py-3 text-[#241002] placeholder:text-[#241002]/45 focus:outline-none focus:border-[#241002] transition-colors";
  const labelClass =
    "block font-mono text-[11px] uppercase tracking-[0.2em] text-[#241002]/60 mb-2";

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32 px-6 md:px-12 bg-burnt text-[#241002]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#241002]/60 flex items-center gap-4 mb-5">
            Contact
            <span className="inline-block h-px w-11 bg-[#241002]" aria-hidden="true" />
          </p>
          <h2 className="font-syne text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-6">
            Let&apos;s build{" "}
            <span className="font-serif italic font-normal">something.</span>
          </h2>
          <p className="text-[#241002]/80 text-lg mb-12 max-w-md leading-relaxed">
            Have a project, a role, or an idea worth talking about? Drop a line.
          </p>

          <div className="border-t border-[#241002]/35 max-w-xl">
            <a
              href="mailto:jayjaywon01@gmail.com"
              className="flex items-center justify-between gap-4 min-h-[60px] py-3 border-b border-[#241002]/35 font-medium hover:pl-2 transition-all"
            >
              <span className="flex items-center gap-3">
                <Mail size={16} />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#241002]/60">
                  Email
                </span>
              </span>
              <span className="text-right break-all">jayjaywon01@gmail.com</span>
            </a>
            <a
              href="tel:+2348163324132"
              className="flex items-center justify-between gap-4 min-h-[60px] py-3 border-b border-[#241002]/35 font-medium hover:pl-2 transition-all"
            >
              <span className="flex items-center gap-3">
                <Phone size={16} />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#241002]/60">
                  Phone
                </span>
              </span>
              <span className="text-right">+234 816 332 4132</span>
            </a>
          </div>

          <div className="mt-10 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-11 h-11 rounded-full border border-[#241002]/40 flex items-center justify-center hover:bg-[#241002] hover:text-burnt transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="space-y-7 lg:pt-24"
        >
          <div>
            <label htmlFor="contact-name" className={labelClass}>Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className={labelClass}>Message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputClass} resize-none`}
              placeholder="Tell me about your project..."
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="flex items-center gap-3 min-h-[52px] px-8 py-4 bg-[#241002] text-[#fff7ec] rounded-full text-xs tracking-[0.22em] uppercase font-medium hover:bg-ink transition-colors disabled:opacity-50"
          >
            <Send size={14} />
            {sending ? "Sending" : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
