import { useState, FormEvent } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { validateContactInput } from '../utils/validation';

interface ContactSectionProps {
  csrfToken: string;
  onRefreshCsrf: () => Promise<string>;
}

export function ContactSection({ csrfToken, onRefreshCsrf }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('volunteer');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const validation = validateContactInput({
      name,
      email,
      phone,
      inquiryType,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const token = csrfToken || (await onRefreshCsrf());
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': token,
        },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus({
          type: 'error',
          message: data.message || 'Could not submit your inquiry. Please try again.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: data.message,
        referenceId: data.referenceId,
      });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-14 sm:py-16 bg-theme-alabaster">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-botanical-grain opacity-40 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-theme-forest text-white p-6 sm:p-8 shadow-[0_22px_48px_-18px_rgba(7,30,17,0.5)] border border-[#1D4E2E]">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#FDBA74] mb-3">
                Connect With Us
              </p>
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-semibold text-white leading-[1.15] tracking-tight mb-4">
                Join a distribution drive or reach our Trust team.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
                Whether you wish to volunteer at a school drive, nominate a rural school needing
                support, or confirm a contribution, our team is ready to assist.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/15">
              <div className="flex items-start gap-3.5 pb-4 border-b border-white/12">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-[#FDBA74]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                    Phone Helpline
                  </p>
                  <a
                    href={`tel:+91${TRUST_INFO.phoneRaw}`}
                    className="text-sm font-mono font-semibold text-white hover:text-[#FDBA74] mt-0.5 inline-block transition-colors"
                  >
                    {TRUST_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pb-4 border-b border-white/12">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-4 h-4 text-[#86EFAC]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                    WhatsApp Support
                  </p>
                  <a
                    href={TRUST_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover:text-[#FDBA74] mt-0.5 inline-block transition-colors"
                  >
                    Message Chandana Seva Trust on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-[#FDBA74]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${TRUST_INFO.email}`}
                    className="text-sm font-medium text-white hover:text-[#FDBA74] mt-0.5 inline-block break-all transition-colors"
                  >
                    {TRUST_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DDD5C7] shadow-[0_18px_44px_-20px_rgba(14,30,20,0.18)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#0E1E14] mb-1.5">
                Send a Message or Volunteer Inquiry
              </h3>
              <p className="text-sm text-[#45564A] mb-6">
                Fields marked * are required. Our team responds within 24 hours.
              </p>

              {status && (
                <div
                  role="status"
                  className={`mb-6 p-4 rounded-xl border text-sm ${
                    status.type === 'success'
                      ? 'bg-[#EFF5EC] border-[#14532D]/30 text-[#14532D]'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  <p className="font-semibold">{status.message}</p>
                  {status.referenceId && (
                    <p className="font-mono text-xs mt-1">Reference ID: {status.referenceId}</p>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9739343808"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                  />
                  {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                  >
                    Inquiry Type *
                  </label>
                  <select
                    id="contact-type"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                  >
                    <option value="volunteer">Volunteer With Us</option>
                    <option value="donation">Sponsor a Drive / Donation</option>
                    <option value="school-support">Recommend a School / Family</option>
                    <option value="general">General Inquiry</option>
                  </select>
                  {errors.inquiryType && (
                    <p className="text-xs text-red-700 mt-1">{errors.inquiryType}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how you would like to connect, volunteer, or support a community drive..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                />
                {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] disabled:opacity-60 text-white text-sm font-semibold shadow-[0_10px_22px_-8px_rgba(234,88,12,0.5)] transition-all min-h-[44px]"
              >
                {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
