import { useState, useEffect, FormEvent } from 'react';
import { Building2, Check, Copy, Maximize2, QrCode, ShieldCheck, X } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { buildUpiDeepLink, validateReceiptInput } from '../utils/validation';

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

  return (
    <section
      id="donate"
      className="relative overflow-hidden py-14 sm:py-16 border-b border-[#E3DDD0] bg-theme-sand"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-botanical-grain opacity-45 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#14532D] mb-2.5">
              Direct Contributions · Section 80G &amp; 12A
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0E1E14] leading-[1.15] tracking-tight">
              Support rural students directly via verified UPI or bank transfer.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#45564A] max-w-md leading-relaxed">
            Every contribution settles directly into{' '}
            <span className="font-semibold text-[#0E1E14]">{TRUST_INFO.bank.accountName}</span>{' '}
            with {TRUST_INFO.bank.bankName} to fund documented school drives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DDD5C7] shadow-[0_18px_44px_-20px_rgba(14,30,20,0.2)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#ECE6DA]">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#EA580C] font-semibold">
                  Official Verified QR
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0E1E14] mt-0.5">
                  Scan &amp; Pay Securely
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                aria-label="Enlarge UPI QR code"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4DFCE] bg-[#EFF5EC] hover:bg-[#E2EDE0] text-xs font-semibold text-[#14532D] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom QR</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 flex flex-col items-center">
                <div className="w-full max-w-[230px] rounded-xl overflow-hidden border border-[#DED6C8] bg-white p-2 shadow-xs">
                  {!qrImgFailed ? (
                    <img
                      src={TRUST_INFO.bank.qrStandeeImage}
                      alt="Verified ICICI Bank UPI QR code for M/S. Chandana Seva Trust"
                      referrerPolicy="no-referrer"
                      onError={() => setQrImgFailed(true)}
                      className="w-full h-auto object-contain block"
                    />
                  ) : (
                    <div className="p-6 text-center">
                      <QrCode className="w-12 h-12 mx-auto text-[#14532D] mb-2" />
                      <p className="text-sm font-medium text-[#0E1E14]">
                        {TRUST_INFO.bank.accountName}
                      </p>
                      <p className="font-mono text-xs text-[#45564A] mt-1">
                        {TRUST_INFO.bank.upiId}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="sm:col-span-6 flex flex-col gap-3.5">
                <div className="p-4 rounded-xl bg-[#FAF8F3] border border-[#E6DFD3]">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#B91C1C]">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{TRUST_INFO.bank.bankName}</span>
                  </div>
                  <p className="font-display text-xl sm:text-[1.35rem] font-semibold text-[#0E1E14] mt-1.5 leading-snug">
                    {TRUST_INFO.name}
                  </p>
                  <p className="text-xs font-mono text-[#45564A] mt-1">
                    {TRUST_INFO.bank.accountName}
                  </p>
                </div>

                <p className="text-xs sm:text-[13px] text-[#45564A] leading-relaxed">
                  Accepted across Google Pay, PhonePe, BHIM UPI, Paytm, CRED, and ICICI iMobile.
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-[#45564A] font-semibold mb-1.5">
                Verified UPI / VPA ID
              </p>
              <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-[#EFF5EC] border border-[#D4DFCE]">
                <code className="font-mono text-xs sm:text-[13px] font-medium text-[#0E1E14] truncate">
                  {TRUST_INFO.bank.upiId}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14532D] hover:bg-[#0B2917] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#ECE6DA] flex items-center gap-2.5 text-xs text-[#14532D] font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#14532D]" />
              <span>
                Direct Trust settlement with verifiable UTR tracking and Section 80G receipt option.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#DDD5C7] shadow-[0_18px_44px_-20px_rgba(14,30,20,0.2)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div
                role="tablist"
                aria-label="Contribution options and tax details"
                className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1 bg-[#FAF8F3] border border-[#E3DDD0] rounded-xl mb-6"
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
                      className={`px-2.5 py-2.5 text-xs sm:text-[13px] font-medium rounded-lg transition-all whitespace-nowrap text-center ${
                        active
                          ? 'bg-[#14532D] text-white shadow-xs font-semibold'
                          : 'text-[#45564A] hover:text-[#0E1E14]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === 'upi' && (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0E1E14] mb-2">
                    Choose a contribution tier or custom amount
                  </h3>
                  <p className="text-sm text-[#45564A] mb-5 leading-relaxed">
                    Select an illustrative sponsorship amount to open your mobile UPI app, or scan
                    the verified {TRUST_INFO.bank.bankName} QR code beside this panel.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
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
                          className={`p-3.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? 'border-[#14532D] bg-[#EFF5EC] text-[#14532D] shadow-xs'
                              : 'border-[#DED6C8] bg-[#FAF8F3]/60 hover:bg-[#EFF5EC]/60 text-[#0E1E14]'
                          }`}
                        >
                          <span className="block font-mono text-base font-semibold tabular-nums">
                            ₹{preset.amount.toLocaleString('en-IN')}
                          </span>
                          <span className="block text-xs text-[#45564A] mt-1">
                            {preset.label.split(' · ')[1]}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="custom-upi-amount"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-2"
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
                      className="w-full px-4 py-3 rounded-xl border border-[#D4DFCE] bg-[#FAF8F3] text-[#0E1E14] font-mono text-base tabular-nums"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'tax80g' && (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-[#EFF5EC] border border-[#D4DFCE]">
                    <ShieldCheck className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#0E1E14]">
                        Section 80G &amp; 12A Tax Exemption Guidance
                      </h3>
                      <p className="text-sm text-[#45564A] mt-1 leading-relaxed">
                        Eligible contributions to {TRUST_INFO.name} qualify for statutory tax
                        deductions under Section 80G of the Indian Income Tax Act, subject to valid
                        PAN verification and official Trust receipt issuance.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#ECE6DA] border border-[#DED6C8] rounded-xl bg-[#FAF8F3]/60">
                    <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs uppercase tracking-wider text-[#45564A]">
                        Trust Account Name
                      </dt>
                      <dd className="text-sm font-semibold text-[#0E1E14]">
                        {TRUST_INFO.bank.accountName}
                      </dd>
                    </div>
                    <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs uppercase tracking-wider text-[#45564A]">
                        Primary Banking Partner
                      </dt>
                      <dd className="text-sm font-medium text-[#0E1E14]">
                        {TRUST_INFO.bank.bankName}
                      </dd>
                    </div>
                    <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs uppercase tracking-wider text-[#45564A]">
                        Official UPI VPA
                      </dt>
                      <dd className="font-mono text-sm font-medium text-[#14532D] break-all">
                        {TRUST_INFO.bank.upiId}
                      </dd>
                    </div>
                    <div className="px-4 py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs uppercase tracking-wider text-[#45564A]">
                        Tax Exemption Status
                      </dt>
                      <dd className="text-sm font-medium text-[#0E1E14]">
                        Section 80G &amp; 12A Eligible (upon receipt verification)
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {activeTab === 'receipt' && (
                <form onSubmit={handleReceiptSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0E1E14]">
                      Request Official 80G Donation Receipt
                    </h3>
                    <p className="text-sm text-[#45564A] mt-1">
                      Share your UTR reference below after donating so the Trust can issue your
                      receipt.
                    </p>
                  </div>

                  {submitStatus && (
                    <div
                      role="status"
                      className={`p-4 rounded-xl border text-sm ${
                        submitStatus.type === 'success'
                          ? 'bg-[#EFF5EC] border-[#14532D]/30 text-[#14532D]'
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
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                      >
                        Donor Full Name *
                      </label>
                      <input
                        id="receipt-donor-name"
                        type="text"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="e.g. Suresh Kulkarni"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                      />
                      {formErrors.donorName && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.donorName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="receipt-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                      >
                        Email for Receipt *
                      </label>
                      <input
                        id="receipt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                      />
                      {formErrors.email && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="receipt-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="receipt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="9739343808"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm text-[#0E1E14]"
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="receipt-amount"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                      >
                        Amount (INR) *
                      </label>
                      <input
                        id="receipt-amount"
                        type="number"
                        min={100}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono tabular-nums text-[#0E1E14]"
                      />
                      {formErrors.amount && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.amount}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="receipt-utr"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
                      >
                        UPI UTR / Transaction Ref *
                      </label>
                      <input
                        id="receipt-utr"
                        type="text"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                        placeholder="e.g. 412345678901"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono text-[#0E1E14]"
                      />
                      {formErrors.transactionRef && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.transactionRef}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="receipt-pan"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#45564A] mb-1.5"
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
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4DFCE] bg-[#FAF8F3] text-sm font-mono uppercase text-[#0E1E14]"
                      />
                      {formErrors.panNumber && (
                        <p className="text-xs text-red-700 mt-1">{formErrors.panNumber}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#14532D] hover:bg-[#0B2917] disabled:opacity-60 text-white text-sm font-semibold transition-colors min-h-[44px]"
                  >
                    {submitting ? 'Submitting Request...' : 'Submit 80G Receipt Request'}
                  </button>
                </form>
              )}
            </div>

            {activeTab === 'upi' && (
              <div className="pt-5 mt-5 border-t border-[#ECE6DA] flex flex-wrap sm:flex-nowrap items-center gap-3">
                <a
                  href={upiHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#EA580C] to-[#D94A08] hover:from-[#C2410C] hover:to-[#B53606] text-white font-semibold text-sm shadow-[0_10px_22px_-8px_rgba(234,88,12,0.55)] transition-all whitespace-nowrap min-h-[44px]"
                >
                  <span>Pay ₹{selectedAmount.toLocaleString('en-IN')} via UPI App</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('receipt')}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-[#D4DFCE] bg-white hover:bg-[#EFF5EC] text-sm font-semibold text-[#0E1E14] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  Already Paid? Request 80G Receipt
                </button>
              </div>
            )}

            {activeTab === 'tax80g' && (
              <div className="pt-5 mt-5 border-t border-[#ECE6DA] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#45564A] leading-relaxed max-w-md">
                  Donors claiming Section 80G deduction must provide their full legal name and
                  10-character PAN while requesting a receipt.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('receipt')}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#0B2917] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Go to Receipt Form
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {qrModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official ICICI Bank UPI QR Code"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQrModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full overflow-hidden border border-[#DED6C8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#ECE6DA]">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#B91C1C]">
                  {TRUST_INFO.bank.bankName}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#0E1E14]">
                  {TRUST_INFO.name} · {TRUST_INFO.bank.accountName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                aria-label="Close QR code modal"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DED6C8] hover:bg-[#FAF8F3]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 bg-[#FAF8F3] flex flex-col items-center">
              <div className="bg-white p-3 rounded-xl border border-[#DED6C8] shadow-xs">
                <img
                  src={TRUST_INFO.bank.qrStandeeImage}
                  alt="Verified ICICI Bank UPI QR Code for M/S. Chandana Seva Trust"
                  referrerPolicy="no-referrer"
                  className="max-h-[58vh] w-auto object-contain"
                />
              </div>
              <code className="mt-4 font-mono text-xs sm:text-sm text-[#14532D] bg-white px-3.5 py-2 rounded-lg border border-[#D4DFCE]">
                {TRUST_INFO.bank.upiId}
              </code>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
