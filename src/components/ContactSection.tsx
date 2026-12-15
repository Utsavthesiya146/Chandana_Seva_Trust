import { useState, FormEvent } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { validateContactInput } from '../utils/validation';
import { Reveal } from './Reveal';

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

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-[#123D32]/15 bg-[#FAF8F2] text-sm text-[#202722] placeholder:text-[#4E5952]/65 focus:bg-white focus:border-[#176B50] focus:ring-2 focus:ring-[#176B50]/15 outline-none transition-all';

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-22 bg-theme-cream"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-editorial-grain opacity-45 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-theme-forest text-white p-7 sm:p-9 shadow-[0_26px_58px_-22px_rgba(11,38,31,0.6)] border border-[#C6A15B]/30">
              <div>
                <div className="flex items-center gap-2.5 mb-3.5">
                  <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                  <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#DFC07C]">
                    Connect With Us
                  </p>
                </div>
                <h2 className="font-display text-3xl sm:text-[2.3rem] font-semibold text-white leading-[1.14] tracking-tight mb-4">
                  Join a distribution drive or reach our Trust team.
                </h2>
                <p className="text-sm sm:text-base text-[#FAF8F2]/82 leading-relaxed mb-8">
                  Whether you wish to volunteer at a school drive, nominate a rural school needing
                  support, or confirm a contribution, our team is ready to assist.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/15">
                <div className="flex items-start gap-3.5 pb-4 border-b border-white/12">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#C6A15B]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4 text-[#DFC07C]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Phone Helpline
                    </p>
                    <a
                      href={`tel:+91${TRUST_INFO.phoneRaw}`}
                      className="text-sm font-mono font-semibold text-white hover:text-[#DFC07C] mt-0.5 inline-block transition-colors"
                    >
                      {TRUST_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pb-4 border-b border-white/12">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#C6A15B]/30 flex items-center justify-center shrink-0 mt-0.5">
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
                      className="text-sm font-semibold text-white hover:text-[#DFC07C] mt-0.5 inline-block transition-colors"
                    >
                      Message Chandana Seva Trust on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#C6A15B]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-[#DFC07C]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/65 font-semibold">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${TRUST_INFO.email}`}
                      className="text-sm font-medium text-white hover:text-[#DFC07C] mt-0.5 inline-block break-all transition-colors"
                    >
                      {TRUST_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#123D32]/12 shadow-[0_22px_52px_-24px_rgba(18,61,50,0.22)] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl sm:text-[1.8rem] font-semibold text-[#202722] mb-1.5">
                  Send a Message or Volunteer Inquiry
                </h3>
                <p className="text-sm text-[#4E5952] mb-6">
                  Fields marked * are required. Our team responds within 24 hours.
                </p>

                {status && (
                  <div
                    role="status"
                    className={`mb-6 p-4 rounded-2xl border text-sm ${
                      status.type === 'success'
                        ? 'bg-[#176B50]/10 border-[#176B50]/30 text-[#123D32]'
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClass}
                    />
                    {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9739343808"
                      className={inputClass}
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
                    >
                      Inquiry Type *
                    </label>
                    <select
                      id="contact-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className={inputClass}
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
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how you would like to connect, volunteer, or support a community drive..."
                    className={inputClass}
                  />
                  {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-shimmer inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-gradient-to-r from-[#123D32] to-[#176B50] hover:from-[#0E3128] hover:to-[#123D32] border border-[#C6A15B]/45 disabled:opacity-60 text-white text-sm font-semibold shadow-[0_12px_26px_-10px_rgba(18,61,50,0.55)] hover:-translate-y-0.5 transition-all min-h-[48px]"
                >
                  {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
