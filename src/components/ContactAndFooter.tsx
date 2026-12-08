import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';

export default function ContactAndFooter() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all four fields before composing your message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const bodyText = `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`;
    const mailtoUrl = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setNotice(
      `Opening your default email client to compose a message to ${PERSONAL.email}. You can also email directly or copy the address.`
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-t border-white/10 bg-[#050505]/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Heading & Direct Links (matching 00:38-00:42 of reference video) */}
            <div className="lg:col-span-6">
              <p className="font-mono-tech mb-3 text-[11px] tracking-[0.25em] text-[#FF4D1C] uppercase">
                07 // CONTACT
              </p>
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-white sm:text-7xl">
                LET&apos;S CREATE
                <br />
                SOMETHING
                <br />
                <span className="text-[#FF4D1C]">MEANINGFUL.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#8E929B] sm:text-base">
                Interested in biotechnology, computational biology, genomics, research collaborations
                and emerging technologies. Always open to meaningful professional conversations and
                opportunities.
              </p>

              {/* Direct Contact Cards */}
              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 border border-white/15 bg-[#0B0B0E] p-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#FF4D1C]" />
                    <a
                      href={`mailto:${PERSONAL.email}`}
                      className="font-mono-tech text-xs text-white hover:text-[#FF4D1C] sm:text-sm"
                    >
                      {PERSONAL.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="font-mono-tech inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-[10px] tracking-wider text-white/80 hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    {copied ? <Check className="h-3 w-3 text-[#FF4D1C]" /> : <Copy className="h-3 w-3" />}
                    {copied ? 'COPIED' : 'COPY EMAIL'}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PERSONAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/15 bg-[#0B0B0E] p-4 text-xs font-medium text-white transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    <span className="font-mono-tech tracking-wider">LINKEDIN</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PERSONAL.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/15 bg-[#0B0B0E] p-4 text-xs font-medium text-white transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    <span className="font-mono-tech tracking-wider">GITHUB</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Validated Contact Form (opens mailto compose) */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-white/15 bg-[#0B0B0E] p-6 sm:p-8"
              >
                <p className="font-mono-tech mb-5 text-[10px] tracking-[0.22em] text-[#8E929B] uppercase">
                  SEND A DIRECT MESSAGE (OPENS YOUR EMAIL CLIENT)
                </p>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8E929B] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#8E929B]/50 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8E929B] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#8E929B]/50 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8E929B] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Research / Bioinformatics / Opportunity"
                      className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#8E929B]/50 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-mono-tech mb-1.5 block text-[10px] tracking-[0.18em] text-[#8E929B] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write your message..."
                      className="w-full resize-none border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#8E929B]/50 focus:border-[#FF4D1C] focus:outline-none"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="font-mono-tech mt-3 text-xs text-[#FF4D1C]">
                    {error}
                  </p>
                )}

                {notice && (
                  <p className="font-mono-tech mt-3 border border-white/15 bg-[#050505] p-3 text-xs text-white/90">
                    {notice}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#FF4D1C] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#ff6238]"
                >
                  <Send className="h-4 w-4" />
                  <span>COMPOSE EMAIL</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050505] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              RAHUL MISHRA
            </p>
            <p className="font-mono-tech mt-1 text-[11px] tracking-[0.2em] text-[#FF4D1C] uppercase">
              BIOTECHNOLOGY × COMPUTATIONAL SCIENCE
            </p>
            <p className="mt-1 text-xs italic text-[#8E929B]">
              &ldquo;Curiosity builds discovery.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-[#8E929B] hover:text-white"
            >
              GITHUB
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-xs text-[#8E929B] hover:text-white"
            >
              LINKEDIN
            </a>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="font-mono-tech text-xs text-[#8E929B] hover:text-white"
            >
              EMAIL
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="font-mono-tech inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-[10px] tracking-[0.18em] text-white transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
