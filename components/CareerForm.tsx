'use client';
import { useFormSubmit } from '@/lib/useFormSubmit';
import { SITE } from '@/lib/site';

const MAX_MB = 5;
const ACCEPT = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

/** Name of the CV file part in Zoho Recruit's web form (the Resume field). If the form is rebuilt in Zoho, check this again. */
const CV_FIELD = '251611000000017197';

const val = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

/** Zoho wants the mobile number with its country code. A bare 10-digit number is treated as Indian (+91). */
function mobile(raw: string) {
  const t = raw.replace(/[\s\-().]/g, '');
  if (t.startsWith('+')) return t;
  if (/^0?\d{10}$/.test(t)) return '+91' + t.slice(-10);
  return t;
}

/**
 * Sends the application to the Zoho Recruit web form, the same way Zoho's own form page does:
 * one multipart request with a `data` field (JSON) and the CV file.
 * Browsers may not be allowed to read Zoho's reply from another website. In that case the request has still
 * been sent, so a blocked reply is treated as sent. A readable reply that says "error" is shown to the visitor.
 */
async function sendToZoho(fd: FormData, endpoint: string) {
  const cv = fd.get('cv');
  const data: Record<string, string> = {
    First_Name: val(fd, 'first_name'),
    Last_Name: val(fd, 'last_name'),
    Email: val(fd, 'email'),
    Mobile: mobile(val(fd, 'phone')),
  };
  if (val(fd, 'link')) data.LinkedIn__s = val(fd, 'link');

  const body = new FormData();
  body.append('data', JSON.stringify(data));
  if (cv instanceof File && cv.name) body.append(CV_FIELD, cv, cv.name);

  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new Error('You appear to be offline. Please try again.');
  let res: Response;
  try {
    res = await fetch(endpoint, { method: 'POST', body });
  } catch {
    return; // reply blocked by the browser; the request itself was sent
  }
  let json: { Candidates?: { status?: string; message?: string }[] } | null = null;
  try {
    json = await res.json();
  } catch {
    /* no readable body */
  }
  const first = json?.Candidates?.[0];
  if (first?.status === 'error') throw new Error(first.message || 'We could not accept this application. Please check your details.');
  if (!res.ok) throw new Error('Something went wrong. Please try again, or email us directly.');
}

/** Simple application form: name, email, mobile, a LinkedIn link and/or a CV file from your device. */
export default function CareerForm() {
  const { state, onSubmit } = useFormSubmit(
    'Aeverion careers application',
    ['first_name', 'last_name', 'email', 'phone'],
    (fd) => {
      const cv = fd.get('cv');
      const hasFile = cv instanceof File && cv.name !== '';
      if (!hasFile && !val(fd, 'link')) return 'Please add your LinkedIn link, or upload your CV.';
      if (hasFile && cv.size > MAX_MB * 1024 * 1024)
        return `Your CV is larger than ${MAX_MB} MB. Please upload a smaller file or share your LinkedIn link instead.`;
      return null;
    },
    { endpoint: SITE.careersEndpoint, submit: sendToZoho },
  );
  return (
    <form id="apply" className="fm" onSubmit={onSubmit} noValidate>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px' }}
      />
      <div className="fld">
        <label htmlFor="c-first">First name</label>
        <input id="c-first" name="first_name" autoComplete="given-name" required />
      </div>
      <div className="fld">
        <label htmlFor="c-last">Last name</label>
        <input id="c-last" name="last_name" autoComplete="family-name" required />
      </div>
      <div className="fld">
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="fld">
        <label htmlFor="c-phone">Mobile</label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
      </div>
      <div className="fld">
        <label htmlFor="c-link">LinkedIn profile link</label>
        <input id="c-link" name="link" type="url" autoComplete="url" placeholder="https://www.linkedin.com/in/…" />
      </div>
      <div className="fld">
        <label htmlFor="c-cv">Or upload your CV</label>
        <input id="c-cv" name="cv" type="file" accept={ACCEPT} />
        <span className="hint">PDF or Word, up to {MAX_MB} MB. From your laptop or phone.</span>
      </div>
      <div className="full">
        <button className="btn dk" type="submit" disabled={state.status === 'sending'}>
          Send application
        </button>
        <div className="fstat" role="status" aria-live="polite">
          {state.message}
        </div>
      </div>
    </form>
  );
}
