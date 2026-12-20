import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { brandInfo, enquiryServices } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  description?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: preselectedService || 'Graphic Design',
    budget: '',
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService && enquiryServices.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      next.service = 'Please select a service.';
    }
    if (form.description.trim().length < 15) {
      next.description = 'Please share a brief project description (at least 15 characters).';
    }
    return next;
  };

  const buildSummaryText = () => {
    const lines = [
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.company.trim() ? `Company / Brand: ${form.company.trim()}` : null,
      `Service Required: ${form.service}`,
      form.budget.trim() ? `Estimated Budget: ${form.budget.trim()}` : null,
      '',
      'Project Description:',
      form.description.trim(),
    ].filter((line): line is string => line !== null);
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPreparedMailto(null);
      setPreparedSummary(null);
      return;
    }

    const subject = `Project Enquiry: ${form.service} — ${form.fullName.trim()}`;
    const body = buildSummaryText();
    const mailtoUrl = `mailto:${brandInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setPreparedSummary(body);
    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hi Riya, I'd like to discuss a ${form.service || 'creative'} project.`
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#0B0917] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -bottom-24 left-1/4 h-[460px] w-[460px] rounded-full bg-[#8B5CF6]/14 blur-[140px]" />
        <div className="absolute top-20 right-10 h-[380px] w-[380px] rounded-full bg-[#3B82F6]/12 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-medium text-[#C4B5FD]">Have a Project in Mind?</p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.03em] text-white">
            Let&apos;s Create Something{' '}
            <span className="text-gradient-animated">Amazing Together.</span>
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300/90">
            Share your brief below to prepare a direct email enquiry to{' '}
            <span className="text-white">{brandInfo.email}</span>, or reach out using the direct
            contact options.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact Details & Functional Actions */}
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-7">
              <h3 className="font-display text-lg font-semibold text-white">
                Contact Details
              </h3>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
                  <div>
                    <p className="text-xs text-zinc-400">Email</p>
                    <a
                      href={`mailto:${brandInfo.email}`}
                      className="font-medium text-white transition-colors hover:text-[#C4B5FD]"
                    >
                      {brandInfo.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
                  <div>
                    <p className="text-xs text-zinc-400">Phone</p>
                    <a
                      href={`tel:${brandInfo.phoneHref}`}
                      className="font-medium tabular-nums text-white transition-colors hover:text-[#C4B5FD]"
                    >
                      {brandInfo.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C4B5FD]" />
                  <div>
                    <p className="text-xs text-zinc-400">Location</p>
                    <p className="font-medium text-white">{brandInfo.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#E879F9]" />
                  <div>
                    <p className="text-xs text-zinc-400">Instagram</p>
                    <a
                      href={brandInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white transition-colors hover:text-[#E879F9]"
                    >
                      {brandInfo.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>

              {/* Direct Functional Action Buttons */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${brandInfo.email}?subject=${encodeURIComponent('Creative Project Enquiry')}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
                >
                  <Mail className="h-4 w-4 text-[#C4B5FD]" />
                  <span>Send Email</span>
                </a>
                <a
                  href={`tel:${brandInfo.phoneHref}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/15"
                >
                  <Phone className="h-4 w-4 text-[#93C5FD]" />
                  <span>Call Me</span>
                </a>
                <a
                  href={brandInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#D946EF]/60 hover:bg-[#D946EF]/15"
                >
                  <Instagram className="h-4 w-4 text-[#F0ABFC]" />
                  <span>Instagram DM</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/10"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-zinc-400">
                WhatsApp Enquiry links to +91 {brandInfo.phoneDisplay} (confirm this number is
                active on WhatsApp before publishing).
              </p>
            </div>
          </Reveal>

          {/* Right: Validated Client Enquiry Form */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-zinc-200">
                    Full Name <span className="text-[#E879F9]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-200">
                    Email Address <span className="text-[#E879F9]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-200">
                    Phone Number <span className="text-xs text-zinc-500">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-zinc-200">
                    Company Name <span className="text-xs text-zinc-500">(optional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Brand or organization"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-zinc-200">
                    Service Required <span className="text-[#E879F9]">*</span>
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#0D0A1B] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                  >
                    {enquiryServices.map((item) => (
                      <option key={item} value={item} className="bg-[#0D0A1B] text-white">
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-rose-300">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-zinc-200">
                    Estimated Budget <span className="text-xs text-zinc-500">(optional)</span>
                  </label>
                  <input
                    id="budget"
                    type="text"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="e.g., INR 15,000 – 40,000"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="description" className="block text-sm font-medium text-zinc-200">
                  Project Description <span className="text-[#E879F9]">*</span>
                </label>
                <textarea
                  id="description"
                  rows={5}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell me about your brand, deliverables, goals and target timeline..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/12 bg-[#080810]/70 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-300">{errors.description}</p>
                )}
              </div>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-400">
                  No backend mail server is connected — submitting prepares an email draft directly
                  in your mail client.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Enquiry</span>
                </button>
              </div>

              {/* Honest Email Draft Ready State */}
              {preparedMailto && preparedSummary && (
                <div className="mt-6 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 p-5">
                  <p className="text-sm font-semibold text-white">
                    Email draft prepared for {brandInfo.email}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                    Your mail app should open automatically. If it did not open, use the buttons
                    below to launch the email draft or copy your enquiry summary manually.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#080810] transition-colors hover:bg-zinc-200"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white hover:bg-white/12"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
