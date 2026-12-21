import { useState, type FormEvent } from 'react';
import { BUSINESS, services } from '@/data/site';

interface EstimateFormProps {
  idPrefix?: string;
  className?: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function EstimateForm({ idPrefix = 'estimate', className = '' }: EstimateFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    const payload = new FormData(formEl);

    const honeypot = String(payload.get('website_alt') ?? '').trim();
    if (honeypot) {
      setStatus('success');
      formEl.reset();
      return;
    }
    payload.delete('website_alt');

    setStatus('sending');
    setErrorMsg('');

    try {
      const body = new URLSearchParams();
      payload.forEach((value, key) => body.append(key, String(value)));

      const response = await fetch(BUSINESS.formUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      const responseText = await response.text();
      let parsed: any = null;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const message =
        parsed?.meta?.message || parsed?.message || parsed?.meta?.detail || responseText || '';

      if (response.ok && parsed?.code === 'OK' && !/spam/i.test(String(message))) {
        setStatus('success');
        formEl.reset();
      } else {
        setStatus('error');
        setErrorMsg(
          message || 'We could not send that request. Please try again or call 980-899-7626.',
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again, or call or text 980-899-7626.');
    }
  };

  if (status === 'success') {
    return (
      <div className={`bg-white rounded-2xl border border-forest/10 p-8 md:p-10 ${className}`}>
        <div className="w-12 h-12 rounded-full bg-lime text-forest flex items-center justify-center">
          <i className="ri-check-line text-2xl" />
        </div>
        <h3 className="font-display text-2xl md:text-3xl text-forest mt-5">Request received.</h3>
        <p className="mt-3 text-sm md:text-base text-forest/70 leading-relaxed max-w-md">
          Thanks — your project details are with Mainhills. We&apos;ll follow up to talk through the
          scope and next step. If it is easier to talk it through now, call or text{' '}
          <a href={BUSINESS.phoneHref} className="underline underline-offset-4 cursor-pointer">
            {BUSINESS.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm text-forest border-b border-forest pb-1 cursor-pointer"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      id={`${idPrefix}-form`}
      data-readdy-form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl border border-forest/10 p-6 md:p-8 lg:p-9 ${className}`}
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="text-[10px] tracking-[0.24em] uppercase text-forest/50">Free estimate</div>
          <h3 className="font-display text-2xl md:text-3xl text-forest mt-2">Tell us about the project</h3>
        </div>
        <span className="hidden sm:flex w-11 h-11 rounded-full bg-forest/5 text-forest items-center justify-center shrink-0">
          <i className="ri-file-list-3-line text-xl" />
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
        <input
          type="text"
          name="website_alt"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          readOnly
          className="hp-website_alt"
        />

        <div className="min-w-0">
          <label htmlFor={`${idPrefix}-name`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            placeholder="First and last name"
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white"
          />
        </div>

        <div className="min-w-0">
          <label htmlFor={`${idPrefix}-phone`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Phone *
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            placeholder="(980) 000-0000"
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white"
          />
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={`${idPrefix}-email`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Email *
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            placeholder="you@email.com"
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white"
          />
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={`${idPrefix}-address`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Property address or neighborhood *
          </label>
          <input
            id={`${idPrefix}-address`}
            name="address"
            required
            placeholder="Street address, city or neighborhood"
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white"
          />
        </div>

        <div className="min-w-0">
          <label htmlFor={`${idPrefix}-service`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Project type
          </label>
          <div className="relative mt-2">
            <select
              id={`${idPrefix}-service`}
              name="service"
              className="w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 pr-9 text-sm text-forest appearance-none focus:outline-none focus:border-forest focus:bg-white cursor-pointer"
            >
              {services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Several of these">Several of these / whole property</option>
              <option value="Not sure yet">Not sure yet — need guidance</option>
            </select>
            <i className="ri-arrow-down-s-line absolute right-3 top-3 text-forest/50 pointer-events-none" />
          </div>
        </div>

        <div className="min-w-0">
          <label htmlFor={`${idPrefix}-sqft`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            Square footage estimate
          </label>
          <input
            id={`${idPrefix}-sqft`}
            name="square_footage"
            placeholder="e.g. 6,000 sq ft or 1/4 acre"
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white"
          />
        </div>

        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={`${idPrefix}-details`} className="text-[10px] tracking-[0.18em] uppercase text-forest/55">
            What would you like to change?
          </label>
          <textarea
            id={`${idPrefix}-details`}
            name="details"
            rows={4}
            maxLength={500}
            placeholder="The space, the problems you want solved, and any timing that matters."
            className="mt-2 w-full box-border rounded-lg border border-forest/15 bg-cream/40 px-3.5 py-3 text-sm text-forest placeholder:text-forest/35 focus:outline-none focus:border-forest focus:bg-white resize-none"
          />
        </div>
      </div>

      {status === 'error' && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[11px] text-forest/50 leading-relaxed max-w-[260px]">
          We use these details only to respond about your project. No obligation, no pressure.
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-dark cursor-pointer whitespace-nowrap disabled:opacity-60 transition-colors"
        >
          {status === 'sending' ? 'Sending…' : 'Request my free estimate'}
          <i className="ri-arrow-right-up-line" />
        </button>
      </div>
    </form>
  );
}