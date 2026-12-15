import { useState, useEffect, FormEvent } from 'react';
import { Building2, Check, Copy, Maximize2, QrCode, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TRUST_INFO } from '../data/trustData';
import { buildUpiDeepLink, validateReceiptInput } from '../utils/validation';
import { EDITORIAL_EASE, Reveal } from './Reveal';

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
    'w-full px-3.5 py-2.5 rounded-xl border border-[#123D32]/15 bg-[#FAF8F2] text-sm text-[#202722] placeholder:text-[#4E5952]/65 focus:bg-white focus:border-[#176B50] focus:ring-2 focus:ring-[#176B50]/15 outline-none transition-all';

  return (
    <section
      id="donate"
      className="relative overflow-hidden py-16 sm:py-22 border-b border-[#123D32]/10 bg-theme-cream"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-editorial-grain opacity-45 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-11">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span aria-hidden="true" className="h-px w-6 bg-[#C6A15B]" />
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#176B50]">
                  Direct Contributions · Section 80G &amp; 12A
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-[2.5rem] font-semibold text-[#202722] leading-[1.14] tracking-tight">
                Support rural students directly via verified UPI or bank transfer.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4E5952] max-w-md leading-relaxed lg:pb-1">
              Every contribution settles directly into{' '}
              <span className="font-semibold text-[#123D32]">{TRUST_INFO.bank.accountName}</span>{' '}
              with {TRUST_INFO.bank.bankName} to fund documented school drives.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-[#C6A15B]/35 shadow-[0_22px_52px_-24px_rgba(18,61,50,0.24)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F2EDE2]">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8C6A2B] font-semibold">
                    Official Verified QR
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#202722] mt-0.5">
                    Scan &amp; Pay Securely
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(true)}
                  aria-label="Enlarge UPI QR code"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#123D32]/15 bg-[#FAF8F2] hover:bg-[#123D32] hover:text-white text-xs font-semibold text-[#123D32] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Zoom QR</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-6 flex flex-col items-center">
                  <div className="w-full max-w-[235px] rounded-2xl overflow-hidden border border-[#C6A15B]/40 bg-[#FAF8F2] p-2.5 shadow-sm">
                    {!qrImgFailed ? (
                      <img
                        src={TRUST_INFO.bank.qrStandeeImage}
                        alt="Verified ICICI Bank UPI QR code for M/S. Chandana Seva Trust"
                        referrerPolicy="no-referrer"
                        onError={() => setQrImgFailed(true)}
                        className="w-full h-auto object-contain block rounded-xl"
                      />
                    ) : (
                      <div className="p-6 text-center">
                        <QrCode className="w-12 h-12 mx-auto text-[#123D32] mb-2" />
                        <p className="text-sm font-medium text-[#202722]">
                          {TRUST_INFO.bank.accountName}
                        </p>
                        <p className="font-mono text-xs text-[#4E5952] mt-1">
                          {TRUST_INFO.bank.upiId}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-6 flex flex-col gap-4">
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F2] border border-[#123D32]/10">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#8C6A2B]">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{TRUST_INFO.bank.bankName}</span>
                    </div>
                    <p className="font-display text-xl sm:text-[1.4rem] font-semibold text-[#123D32] mt-2 leading-snug">
                      {TRUST_INFO.name}
                    </p>
                    <p className="text-xs font-mono text-[#4E5952] mt-1">
                      {TRUST_INFO.bank.accountName}
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#4E5952] leading-relaxed">
                    Accepted across Google Pay, PhonePe, BHIM UPI, Paytm, CRED, and ICICI iMobile.
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#4E5952] font-semibold mb-2">
                  Verified UPI / VPA ID
                </p>
                <div className="flex items-center justify-between gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F2] border border-[#123D32]/15">
                  <code className="font-mono text-xs sm:text-[13px] font-medium text-[#123D32] truncate">
                    {TRUST_INFO.bank.upiId}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#123D32] hover:bg-[#176B50] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedUpi ? (
                      <Check className="w-3.5 h-3.5 text-[#DFC07C]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#DFC07C]" />
                    )}
                    <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F2EDE2] flex items-center gap-2.5 text-xs text-[#176B50] font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[#C6A15B]" />
                <span>
                  Direct Trust settlement with verifiable UTR tracking and Section 80G receipt
                  option.
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl border border-[#123D32]/12 shadow-[0_22px_52px_-24px_rgba(18,61,50,0.24)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div
                  role="tablist"
                  aria-label="Contribution options and tax details"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1.5 bg-[#F2EDE2] border border-[#123D32]/10 rounded-2xl mb-7"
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
                        className={`relative px-3 py-2.5 text-xs sm:text-[13px] font-semibold rounded-xl transition-colors whitespace-nowrap text-center z-10 ${
                          active ? 'text-white' : 'text-[#4E5952] hover:text-[#123D32]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="donate-tab-pill"
                            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-xl bg-[#123D32] shadow-xs -z-10"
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
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    >
                      <h3 className="font-display text-2xl font-semibold text-[#202722] mb-2">
                        Choose a contribution tier or custom amount
                      </h3>
                      <p className="text-sm text-[#4E5952] mb-6 leading-relaxed">
                        Select an illustrative sponsorship amount to open your mobile UPI app, or
                        scan the verified {TRUST_INFO.bank.bankName} QR code beside this panel.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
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
                              className={`p-4 rounded-2xl border text-left transition-all duration-200 ${
                                isSelected
                                  ? 'border-[#123D32] bg-[#123D32] text-white shadow-[0_12px_26px_-14px_rgba(18,61,50,0.65)]'
                                  : 'border-[#123D32]/15 bg-[#FAF8F2] hover:border-[#C6A15B] hover:bg-[#F2EDE2]/70 text-[#202722]'
                              }`}
                            >
                              <span
                                className={`block font-mono text-lg font-bold tabular-nums ${
                                  isSelected ? 'text-[#DFC07C]' : 'text-[#123D32]'
                                }`}
                              >
                                ₹{preset.amount.toLocaleString('en-IN')}
                              </span>
                              <span
                                className={`block text-xs mt-1.5 leading-snug ${
                                  isSelected ? 'text-[#FAF8F2]/90' : 'text-[#4E5952]'
                                }`}
                              >
                                {preset.label.split(' · ')[1]}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mb-6">
                        <label
                          htmlFor="custom-upi-amount"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-2"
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
                          className="w-full px-4 py-3 rounded-xl border border-[#123D32]/15 bg-[#FAF8F2] text-[#123D32] font-mono font-semibold text-base tabular-nums focus:bg-white focus:border-[#176B50] focus:ring-2 focus:ring-[#176B50]/15 outline-none transition-all"
                        />
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'tax80g' && (
                    <motion.div
                      key="tab-tax80g"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="space-y-5"
                    >
                      <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-[#FAF8F2] border border-[#C6A15B]/35">
                        <ShieldCheck className="w-5 h-5 text-[#176B50] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#123D32]">
                            Section 80G &amp; 12A Tax Exemption Guidance
                          </h3>
                          <p className="text-sm text-[#4E5952] mt-1 leading-relaxed">
                            Eligible contributions to {TRUST_INFO.name} qualify for statutory tax
                            deductions under Section 80G of the Indian Income Tax Act, subject to
                            valid PAN verification and official Trust receipt issuance.
                          </p>
                        </div>
                      </div>

                      <dl className="divide-y divide-[#F2EDE2] border border-[#123D32]/12 rounded-2xl bg-[#FAF8F2]/70">
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-xs uppercase tracking-wider text-[#4E5952]">
                            Trust Account Name
                          </dt>
                          <dd className="text-sm font-semibold text-[#123D32]">
                            {TRUST_INFO.bank.accountName}
                          </dd>
                        </div>
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-xs uppercase tracking-wider text-[#4E5952]">
                            Primary Banking Partner
                          </dt>
                          <dd className="text-sm font-medium text-[#202722]">
                            {TRUST_INFO.bank.bankName}
                          </dd>
                        </div>
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-xs uppercase tracking-wider text-[#4E5952]">
                            Official UPI VPA
                          </dt>
                          <dd className="font-mono text-sm font-medium text-[#176B50] break-all">
                            {TRUST_INFO.bank.upiId}
                          </dd>
                        </div>
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="text-xs uppercase tracking-wider text-[#4E5952]">
                            Tax Exemption Status
                          </dt>
                          <dd className="text-sm font-medium text-[#202722]">
                            Section 80G &amp; 12A Eligible (upon receipt verification)
                          </dd>
                        </div>
                      </dl>
                    </motion.div>
                  )}

                  {activeTab === 'receipt' && (
                    <motion.form
                      key="tab-receipt"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      onSubmit={handleReceiptSubmit}
                      noValidate
                      className="space-y-4"
                    >
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#202722]">
                          Request Official 80G Donation Receipt
                        </h3>
                        <p className="text-sm text-[#4E5952] mt-1">
                          Share your UTR reference below after donating so the Trust can issue your
                          receipt.
                        </p>
                      </div>

                      {submitStatus && (
                        <div
                          role="status"
                          className={`p-4 rounded-2xl border text-sm ${
                            submitStatus.type === 'success'
                              ? 'bg-[#176B50]/10 border-[#176B50]/30 text-[#123D32]'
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                            className="block text-xs font-semibold uppercase tracking-wider text-[#4E5952] mb-1.5"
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
                        className="btn-shimmer inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#123D32] to-[#176B50] hover:from-[#0E3128] hover:to-[#123D32] disabled:opacity-60 text-white text-sm font-semibold transition-all min-h-[46px] shadow-sm"
                      >
                        {submitting ? 'Submitting Request...' : 'Submit 80G Receipt Request'}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {activeTab === 'upi' && (
                <div className="pt-5 mt-5 border-t border-[#F2EDE2] flex flex-wrap sm:flex-nowrap items-center gap-3">
                  <a
                    href={upiHref}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#123D32] to-[#176B50] hover:from-[#0E3128] hover:to-[#123D32] border border-[#C6A15B]/45 text-white font-semibold text-sm shadow-[0_12px_26px_-10px_rgba(18,61,50,0.55)] hover:-translate-y-0.5 transition-all whitespace-nowrap min-h-[46px]"
                  >
                    <span>Pay ₹{selectedAmount.toLocaleString('en-IN')} via UPI App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveTab('receipt')}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#123D32]/20 bg-[#FAF8F2] hover:bg-[#F2EDE2] text-sm font-semibold text-[#123D32] transition-colors whitespace-nowrap min-h-[46px]"
                  >
                    Already Paid? Request 80G Receipt
                  </button>
                </div>
              )}

              {activeTab === 'tax80g' && (
                <div className="pt-5 mt-5 border-t border-[#F2EDE2] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#4E5952] leading-relaxed max-w-md">
                    Donors claiming Section 80G deduction must provide their full legal name and
                    10-character PAN while requesting a receipt.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('receipt')}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#123D32] hover:bg-[#176B50] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    Go to Receipt Form
                  </button>
                </div>
              )}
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
            className="fixed inset-0 z-50 bg-[#0A231C]/82 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setQrModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="bg-white rounded-3xl max-w-md w-full overflow-hidden border border-[#C6A15B]/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#F2EDE2]">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#8C6A2B]">
                    {TRUST_INFO.bank.bankName}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#202722]">
                    {TRUST_INFO.name} · {TRUST_INFO.bank.accountName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label="Close QR code modal"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-[#123D32]/15 hover:bg-[#FAF8F2] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 bg-[#FAF8F2] flex flex-col items-center">
                <div className="bg-white p-3.5 rounded-2xl border border-[#C6A15B]/35 shadow-xs">
                  <img
                    src={TRUST_INFO.bank.qrStandeeImage}
                    alt="Verified ICICI Bank UPI QR Code for M/S. Chandana Seva Trust"
                    referrerPolicy="no-referrer"
                    className="max-h-[58vh] w-auto object-contain rounded-xl"
                  />
                </div>
                <code className="mt-4 font-mono text-xs sm:text-sm text-[#123D32] bg-white px-4 py-2 rounded-full border border-[#123D32]/15">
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
