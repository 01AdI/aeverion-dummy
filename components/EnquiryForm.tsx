'use client';
import { useEffect, useState } from 'react';
import { useFormSubmit } from '@/lib/useFormSubmit';

const PATHWAYS = [
  { id: 'land', type: 'Land Opportunities', label: 'Tell us about the opportunity', btn: 'Discuss a Land Opportunity', text: 'For land and development opportunities that merit evaluation and conversation.' },
  { id: 'residential', type: 'Residential Development', label: 'Tell us about the development', btn: 'Discuss a Development', text: 'For upcoming developments, development strategy, market activation and integrated Design-to-Delivery engagements.' },
  { id: 'partnership', type: 'Strategic Partnerships', label: 'How would you like to work together?', btn: 'Explore a Partnership', text: 'For businesses, specialist partners and institutions exploring opportunities to work alongside Aeverion.' },
  { id: 'corporate', type: 'Corporate Enquiries', label: 'How can we help?', btn: 'Connect with Aeverion', text: 'For corporate, media and other business conversations.' },
];

/** Connect page: choose a pathway, then send the enquiry. Opens on the pathway named in the URL hash (#land, #residential...). */
export default function EnquiryForm() {
  const [i, setI] = useState(0);
  const p = PATHWAYS[i];
  const { state, onSubmit } = useFormSubmit(`Aeverion enquiry: ${p.type}`, ['name', 'email', 'message']);

  useEffect(() => {
    const pick = () => {
      const idx = PATHWAYS.findIndex((x) => x.id === window.location.hash.replace('#', ''));
      if (idx >= 0) setI(idx);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);

  return (
    <>
      <div className="pw" id="pathways" role="group" aria-label="Enquiry type">
        {PATHWAYS.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
            <span className="bd">
              <b>{x.type}</b>
              <span>{x.text}</span>
            </span>
          </button>
        ))}
      </div>
      <form id="enquiry" className="fm" onSubmit={onSubmit} noValidate>
        <input type="hidden" name="enquiry_type" value={p.type} />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} />
        <div className="fld">
          <label htmlFor="f-name">Name</label>
          <input id="f-name" name="name" autoComplete="name" required />
        </div>
        <div className="fld">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="fld full">
          <label htmlFor="f-org">Organisation</label>
          <input id="f-org" name="organisation" autoComplete="organization" />
        </div>
        <div className="fld full">
          <label htmlFor="f-msg">{p.label}</label>
          <textarea id="f-msg" name="message" rows={4} required />
        </div>
        <div className="full">
          <button className="btn dk" type="submit" disabled={state.status === 'sending'}>{p.btn}</button>
          <div className="fstat" id="fstat" role="status" aria-live="polite">{state.message}</div>
        </div>
      </form>
    </>
  );
}
