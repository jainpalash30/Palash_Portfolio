import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";
import { socialLinks } from "../data/content";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill all fields.");
      return;
    }
    setStatus("Message sent. Thanks for reaching out!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="scroll-mt-28 py-14 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div whileHover={{ y: -5 }} className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-7">
          <SectionTitle
            eyebrow="Contact"
            title="Let's build something useful."
            subtitle="Share your project, role, or collaboration idea."
          />
          <div className="space-y-3 text-sm text-textSub sm:text-base">
            <a
              className="interactive flex items-center gap-3 hover:-translate-x-0.5 hover:text-accent"
              href={`mailto:${socialLinks.email}`}
            >
              <Mail size={20} className="text-accent" /> {socialLinks.email}
            </a>
            <a
              className="interactive flex items-center gap-3 hover:text-accent"
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={20} className="text-accent" /> {socialLinks.github.replace("https://", "")}
            </a>
            <a
              className="interactive flex items-center gap-3 hover:text-accent"
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={20} className="text-accent" /> {socialLinks.linkedin.replace("https://www.", "")}
            </a>
          </div>
        </motion.div>

        <motion.form
          whileHover={{ y: -5 }}
          onSubmit={submit}
          className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-7"
        >
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-textSub sm:text-base">Your Name</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                className="w-full rounded-xl border border-stroke bg-bg/60 px-4 py-3 text-textMain outline-none focus:border-accent/60"
                placeholder="Enter your name"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-textSub sm:text-base">Email Address</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                className="w-full rounded-xl border border-stroke bg-bg/60 px-4 py-3 text-textMain outline-none focus:border-accent/60"
                placeholder="Enter your email"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-textSub sm:text-base">Message</span>
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={onChange}
                className="w-full resize-none rounded-xl border border-stroke bg-bg/60 px-4 py-3 text-textMain outline-none focus:border-accent/60"
                placeholder="Tell me about your project or role"
              />
            </label>
          </div>
          <button className="interactive mt-5 w-full rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-[rgb(var(--bg))] hover:bg-accentStrong sm:text-base">
            Send Message
          </button>
          {status ? <p className="mt-3 text-sm text-accent">{status}</p> : null}
        </motion.form>
      </div>
    </section>
  );
}
