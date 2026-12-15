import { useState, useEffect, FormEvent } from 'react';
import { Building2, Check, Copy, Maximize2, QrCode, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';
import { buildUpiDeepLink, validateReceiptInput } from '../utils/validation';
import { Magnetic, Tilt3DCard } from './Motion3D';
import { EDITORIAL_EASE, Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface DonateSectionProps {
  csrfToken: string;
  onRefreshCsrf: () => Promise<string>;
}

type DonateTab = 'upi' | 'tax80g' | 'receipt';

const PRESET_AMOUNTS = [
  { amount: 500, label: '₹500 · 2 Warm Sweaters' },
  { amount: 1500, label: '₹1,500 · Family Food Kit' },
  { amount: 3000, label: '₹3,000 · School Uniform Set' },
];

export function DonateSection({ csrfToken, onRefreshCsrf }: DonateSectionProps) {
  const [activeTab, setActiveTab] = useState<DonateTab>('upi');
  const [selectedAmount, setSelectedAmount] = useState<number>(1500);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrImgFailed, setQrImgFailed] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQrModalOpen(false);
      }
    };
    if (qrModalOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [qrModalOpen]);

  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('1500');
  const [transactionRef, setTransactionRef] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: string;
  } | null>(null);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(TRUST_INFO.bank.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    } catch {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    }
  };

  const upiHref = buildUpiDeepLink({
    vpa: TRUST_INFO.bank.upiId,
    payeeName: TRUST_INFO.bank.accountName,
    amount: selectedAmount,
    note: 'Chandana Seva Trust Contribution',
  });

  const handleReceiptSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    const validation = validateReceiptInput({
      donorName,
      email,
      phone,
      amount,
      transactionRef,
      panNumber,
    });

    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmitting(true);

    try {
      const token = csrfToken || (await onRefreshCsrf());
      const res = await fetch('/api/receipt-request', {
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
          setFormErrors(data.errors);
        }
        setSubmitStatus({
          type: 'error',
          message: data.message || 'Unable to submit receipt request.',
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        message: data.message,
        referenceId: data.referenceId,
      });
      setDonorName('');
      setEmail('');
      setPhone('');
      setTransactionRef('');
      setPanNumber('');
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error while sending request. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-[#141A17]/15 bg-[#FAF7F0] text-sm text-[#141A17] placeholder:text-[#4E5853]/60 focus:bg-white focus:border-[#1F6E52] focus:ring-2 focus:ring-[#1F6E52]/15 outline-none transition-all';

  return (
    <section
      id="donate"
      className="relative overflow-hidden section-pad border-b border-[#141A17]/10 bg-[#F1ECE1]"
    >
      <div className="site-container">
        <Reveal>
          <SectionHeader
            eyebrow="Direct Contributions · Section 80G & 12A"
            title="Support rural students directly via verified UPI or bank transfer."
            description={
              <>
                Every contribution settles directly into{' '}
                <span className="font-semibold text-[#141A17]">
                  {TRUST_INFO.bank.accountName}
                </span>{' '}
                with {TRUST_INFO.bank.bankName} to fund documented school drives.
              </>
            }
          />
        </Reveal>

        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-6 min-w-0">
              <Tilt3DCard maxTilt={3.5} glowColor="rgba(217, 83, 30, 0.16)">
                <div className="rounded-2xl bg-botanical-dark text-[#FAF7F0] border border-white/12 shadow-[0_24px_56px_-22px_rgba(13,31,24,0.48)] p-6 sm:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/12">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9531E] font-semibold">
                        Official Verified QR
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-0.5">
                        Scan &amp; Pay Securely
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQrModalOpen(true)}
                      aria-label="Enlarge UPI QR code"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#D9531E] border border-white/15 text-xs font-semibold text-white backdrop-blur-md transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Zoom QR</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-6 min-w-0 flex justify-center">
                      <div className="w-full max-w-[225px] rounded-2xl overflow-hidden bg-white p-2.5 shadow-xl">
                        {!qrImgFailed ? (
                          <img
                            src={TRUST_INFO.bank.qrStandeeImage}
                            alt="Verified ICICI Bank UPI QR code for M/S. Chandana Seva Trust"
                            referrerPolicy="no-referrer"
                            onError={() => setQrImgFailed(true)}
                            className="w-full h-auto object-contain block rounded-xl"
                          />
                        ) : (
                          <div className="p-6 text-center text-[#141A17]">
                            <QrCode className="w-12 h-12 mx-auto mb-2" />
                            <p className="text-sm font-medium">{TRUST_INFO.bank.accountName}</p>
                            <p className="font-mono text-xs mt-1">{TRUST_INFO.bank.upiId}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-6 min-w-0 flex flex-col gap-4">
                      <div className="p-4 rounded-xl bg-white/[0.06] border border-white/10">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#D9531E]">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{TRUST_INFO.bank.bankName}</span>
                        </div>
                        <p className="font-display text-xl font-semibold text-white mt-1.5 leading-snug">
                          {TRUST_INFO.name}
                        </p>
                        <p className="text-xs font-mono text-[#FAF7F0]/72 mt-1">
                          {TRUST_INFO.bank.accountName}
                        </p>
                      </div>

                      <p className="text-xs sm:text-[13px] text-[#FAF7F0]/78 leading-relaxed">
                        Accepted across Google Pay, PhonePe, BHIM UPI, Paytm, CRED, and ICICI
                        iMobile.
                      </p>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#FAF7F0]/68 font-semibold mb-2">
                      Verified UPI / VPA ID
                    </p>
                    <div className="flex items-center justify-between gap-2.5 min-w-0 p-3 rounded-xl bg-black/30 border border-white/12">
                      <code className="font-mono text-xs sm:text-[13px] font-medium text-[#FAF7F0] truncate min-w-0 flex-1">
                        {TRUST_INFO.bank.upiId}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D9531E] hover:bg-[#B84214] text-white text-xs font-semibold active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
                      >
                        {copiedUpi ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/12 flex items-center gap-2.5 text-xs text-[#FAF7F0]/80 font-medium">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-[#D9531E]" />
                    <span>
                      Direct Trust settlement with verifiable UTR tracking and Section 80G receipt
                      option.
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-6 min-w-0 bg-white rounded-2xl border border-[#141A17]/10 shadow-[0_20px_48px_-24px_rgba(13,31,24,0.16)] p-6 sm:p-8 flex flex-col gap-6">
              <div
                role="tablist"
                aria-label="Contribution options and tax details"
                className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1.5 bg-[#FAF7F0] border border-[#141A17]/10 rounded-xl"
              >
                {(
                  [
                    { id: 'upi', label: 'UPI Quick Pay' },
                    { id: 'tax80g', label: '80G & 12A Details' },
                    { id: 'receipt', label: 'Request 80G Receipt' },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-2.5 py-2.5 text-xs sm:text-[13px] font-semibold rounded-lg transition-colors whitespace-nowrap text-center z-10 ${
                        active ? 'text-white' : 'text-[#4E5853] hover:text-[#141A17]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="donate-tab-pill"
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-lg bg-[#0D1F18] shadow-xs -z-10"
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'upi' && (
                  <motion.div
                    key="tab-upi"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#141A17] mb-2">
                        Choose a contribution tier or custom amount
                      </h3>
                      <p className="text-sm text-[#4E5853] leading-relaxed">
                        Select an illustrative sponsorship amount to open your mobile UPI app, or
                        scan the verified {TRUST_INFO.bank.bankName} QR code beside this panel.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PRESET_AMOUNTS.map((preset) => {
                        const isSelected = selectedAmount === preset.amount;
                        return (
                          <button
                            key={preset.amount}
                            type="button"
                            onClick={() => {
                              setSelectedAmount(preset.amount);
                              setAmount(String(preset.amount));
                            }}
                            className={`p-3.5 rounded-xl border text-left active:scale-[0.98] transition-all ${
                              isSelected
                                ? 'border-[#0D1F18] bg-[#0D1F18] text-white shadow-sm'
                                : 'border-[#141A17]/12 bg-[#FAF7F0] hover:bg-[#F1ECE1] text-[#141A17]'
                            }`}
                          >
                            <span
                              className={`block font-mono text-base font-bold tabular-nums ${
                                isSelected ? 'text-[#D9531E]' : 'text-[#141A17]'
                              }`}
                            >
                              ₹{preset.amount.toLocaleString('en-IN')}
                            </span>
                            <span
                              className={`block text-xs mt-1 leading-snug ${
                                isSelected ? 'text-[#FAF7F0]/86' : 'text-[#4E5853]'
                              }`}
                            >
                              {preset.label.split(' · ')[1]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="custom-upi-amount"
                        className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-2"
                      >
                        Custom Contribution Amount (INR)
                      </label>
                      <input
                        id="custom-upi-amount"
                        type="number"
                        min={100}
                        step={50}
                        value={selectedAmount}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 0;
                          setSelectedAmount(val);
                          if (val > 0) setAmount(String(val));
                        }}
                        className="w-full px-4 py-3 rounded-xl border border-[#141A17]/15 bg-[#FAF7F0] text-[#141A17] font-mono font-semibold text-base tabular-nums focus:bg-white focus:border-[#1F6E52] focus:ring-2 focus:ring-[#1F6E52]/15 outline-none transition-all"
                      />
                    </div>

                    <div className="pt-4 border-t border-[#F1ECE1] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      <Magnetic strength={0.14} className="w-full sm:w-auto">
                        <a
                          href={upiHref}
                          className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#D9531E] hover:bg-[#B84214] text-white font-semibold text-sm shadow-[0_12px_26px_-10px_rgba(217,83,30,0.5)] active:scale-[0.98] transition-all whitespace-nowrap min-h-[46px]"
                        >
                          <span>Pay ₹{selectedAmount.toLocaleString('en-IN')} via UPI App</span>
                        </a>
                      </Magnetic>
                      <button
                        type="button"
                        onClick={() => setActiveTab('receipt')}
                        className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-[#141A17]/15 bg-[#FAF7F0] hover:bg-[#F1ECE1] text-sm font-semibold text-[#141A17] active:scale-[0.98] transition-all min-h-[46px]"
                      >
                        Already Paid? Request 80G Receipt
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'tax80g' && (
                  <motion.div
                    key="tab-tax80g"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF7F0] border border-[#141A17]/10">
                      <ShieldCheck className="w-5 h-5 text-[#1F6E52] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#141A17]">
                          Section 80G &amp; 12A Tax Exemption Guidance
                        </h3>
                        <p className="text-sm text-[#4E5853] mt-1 leading-relaxed">
                          Eligible contributions to {TRUST_INFO.name} qualify for statutory tax
                          deductions under Section 80G of the Indian Income Tax Act, subject to
                          valid PAN verification and official Trust receipt issuance.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-[#F1ECE1] border border-[#141A17]/10 rounded-xl bg-[#FAF7F0]/60">
                      <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs uppercase tracking-wider text-[#4E5853]">
                          Trust Account Name
                        </dt>
                        <dd className="text-sm font-semibold text-[#141A17]">
                          {TRUST_INFO.bank.accountName}
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs uppercase tracking-wider text-[#4E5853]">
                          Primary Banking Partner
                        </dt>
                        <dd className="text-sm font-medium text-[#141A17]">
                          {TRUST_INFO.bank.bankName}
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs uppercase tracking-wider text-[#4E5853]">
                          Official UPI VPA
                        </dt>
                        <dd className="font-mono text-sm font-medium text-[#1F6E52] break-all">
                          {TRUST_INFO.bank.upiId}
                        </dd>
                      </div>
                      <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="text-xs uppercase tracking-wider text-[#4E5853]">
                          Tax Exemption Status
                        </dt>
                        <dd className="text-sm font-medium text-[#141A17]">
                          Section 80G &amp; 12A Eligible (upon receipt verification)
                        </dd>
                      </div>
                    </dl>

                    <div className="pt-4 border-t border-[#F1ECE1] flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-[#4E5853] leading-relaxed max-w-md">
                        Donors claiming Section 80G deduction must provide their full legal name and
                        10-character PAN while requesting a receipt.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('receipt')}
                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0D1F18] hover:bg-[#1F6E52] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        Go to Receipt Form
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'receipt' && (
                  <motion.form
                    key="tab-receipt"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    onSubmit={handleReceiptSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#141A17]">
                        Request Official 80G Donation Receipt
                      </h3>
                      <p className="text-sm text-[#4E5853] mt-1">
                        Share your UTR reference below after donating so the Trust can issue your
                        receipt.
                      </p>
                    </div>

                    {submitStatus && (
                      <div
                        role="status"
                        className={`p-4 rounded-xl border text-sm ${
                          submitStatus.type === 'success'
                            ? 'bg-[#1F6E52]/10 border-[#1F6E52]/30 text-[#1F6E52]'
                            : 'bg-red-50 border-red-200 text-red-800'
                        }`}
                      >
                        <p className="font-semibold">{submitStatus.message}</p>
                        {submitStatus.referenceId && (
                          <p className="font-mono text-xs mt-1">
                            Tracking Ref: {submitStatus.referenceId}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="receipt-donor-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          Donor Full Name *
                        </label>
                        <input
                          id="receipt-donor-name"
                          type="text"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          placeholder="e.g. Suresh Kulkarni"
                          className={inputClass}
                        />
                        {formErrors.donorName && (
                          <p className="text-xs text-red-700 mt-1">{formErrors.donorName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="receipt-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          Email for Receipt *
                        </label>
                        <input
                          id="receipt-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                        {formErrors.email && (
                          <p className="text-xs text-red-700 mt-1">{formErrors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="receipt-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="receipt-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9739343808"
                          className={inputClass}
                        />
                        {formErrors.phone && (
                          <p className="text-xs text-red-700 mt-1">{formErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="receipt-amount"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          Amount (INR) *
                        </label>
                        <input
                          id="receipt-amount"
                          type="number"
                          min={100}
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className={`${inputClass} font-mono tabular-nums`}
                        />
                        {formErrors.amount && (
                          <p className="text-xs text-red-700 mt-1">{formErrors.amount}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="receipt-utr"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          UPI UTR / Transaction Ref *
                        </label>
                        <input
                          id="receipt-utr"
                          type="text"
                          value={transactionRef}
                          onChange={(e) => setTransactionRef(e.target.value)}
                          placeholder="e.g. 412345678901"
                          className={`${inputClass} font-mono`}
                        />
                        {formErrors.transactionRef && (
                          <p className="text-xs text-red-700 mt-1">
                            {formErrors.transactionRef}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="receipt-pan"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5853] mb-1.5"
                        >
                          Donor PAN (for 80G)
                        </label>
                        <input
                          id="receipt-pan"
                          type="text"
                          maxLength={10}
                          value={panNumber}
                          onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                          placeholder="ABCDE1234F"
                          className={`${inputClass} font-mono uppercase`}
                        />
                        {formErrors.panNumber && (
                          <p className="text-xs text-red-700 mt-1">{formErrors.panNumber}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#D9531E] hover:bg-[#B84214] disabled:opacity-60 text-white text-sm font-semibold active:scale-[0.98] transition-all min-h-[46px]"
                    >
                      {submitting ? 'Submitting Request...' : 'Submit 80G Receipt Request'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Official ICICI Bank UPI QR Code"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#091611]/88 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1ECE1]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider font-semibold text-[#D9531E]">
                    {TRUST_INFO.bank.bankName}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#141A17]">
                    {TRUST_INFO.name} · {TRUST_INFO.bank.accountName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label="Close QR code modal"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#FAF7F0] hover:bg-[#F1ECE1] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 bg-[#FAF7F0] flex flex-col items-center">
                <div className="bg-white p-3 rounded-xl border border-[#141A17]/10 shadow-xs">
                  <img
                    src={TRUST_INFO.bank.qrStandeeImage}
                    alt="Verified ICICI Bank UPI QR Code for M/S. Chandana Seva Trust"
                    referrerPolicy="no-referrer"
                    className="max-h-[58vh] w-auto object-contain"
                  />
                </div>
                <code className="mt-4 font-mono text-xs sm:text-sm text-[#141A17] bg-white px-4 py-2 rounded-full border border-[#141A17]/12">
                  {TRUST_INFO.bank.upiId}
                </code>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
