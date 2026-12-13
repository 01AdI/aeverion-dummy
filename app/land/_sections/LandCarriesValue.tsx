import type { CSSProperties } from 'react';

export default function LandCarriesValue() {
  return (
    <section className="s w ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2">Land carries value.</h2>
            <p className="lead">Understanding its possibilities creates opportunity.</p>
            <p>
              Aeverion Land takes a considered approach to identifying and evaluating land opportunities through the combined perspective of
              location, market dynamics, development potential and strategic relevance.
            </p>
            <p>Our interest extends beyond connecting a parcel with a transaction.</p>
            <p>
              <b style={{ fontWeight: '600' } as CSSProperties}>We seek to understand the possibilities that lie within it.</b>
            </p>
            <div className="tl" style={{ padding: '12px 0' } as CSSProperties}>
              <b style={{ fontWeight: '600' } as CSSProperties}>Location</b>
            </div>
            <div className="tl" style={{ padding: '12px 0' } as CSSProperties}>
              <b style={{ fontWeight: '600' } as CSSProperties}>Market dynamics</b>
            </div>
            <div className="tl" style={{ padding: '12px 0' } as CSSProperties}>
              <b style={{ fontWeight: '600' } as CSSProperties}>Development potential</b>
            </div>
            <div className="tl" style={{ padding: '12px 0' } as CSSProperties}>
              <b style={{ fontWeight: '600' } as CSSProperties}>Strategic relevance</b>
            </div>
          </div>
          <div className="rv">
            <svg className="svgv" viewBox="0 0 342 330" aria-label="Four lenses overlapping around Opportunity">
              <circle
                cx="132"
                cy="120"
                r="66"
                fill="rgba(196,146,58,0.1)"
                stroke="#C4923A"
                strokeWidth="1.4"
                className="dg"
                pathLength="1"
                style={{ animationDelay: '0.0s' } as CSSProperties}
              />
              <circle
                cx="210"
                cy="120"
                r="66"
                fill="rgba(196,146,58,0.12000000000000001)"
                stroke="#C4923A"
                strokeWidth="1.4"
                className="dg"
                pathLength="1"
                style={{ animationDelay: '0.2s' } as CSSProperties}
              />
              <circle
                cx="132"
                cy="198"
                r="66"
                fill="rgba(196,146,58,0.14)"
                stroke="#C4923A"
                strokeWidth="1.4"
                className="dg"
                pathLength="1"
                style={{ animationDelay: '0.4s' } as CSSProperties}
              />
              <circle
                cx="210"
                cy="198"
                r="66"
                fill="rgba(196,146,58,0.16)"
                stroke="#C4923A"
                strokeWidth="1.4"
                className="dg"
                pathLength="1"
                style={{ animationDelay: '0.6000000000000001s' } as CSSProperties}
              />
              <circle cx="171" cy="159" r="30" fill="#C4923A" />
              <text x="171" y="163" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0A1A1A">
                Opportunity
              </text>
              <text x="132" y="62" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                Location
              </text>
              <text x="214" y="62" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                Market dynamics
              </text>
              <text x="116" y="292" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                Development
              </text>
              <text x="116" y="305" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                potential
              </text>
              <text x="226" y="292" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                Strategic
              </text>
              <text x="226" y="305" fontSize="11" fontWeight="600" textAnchor="middle" fill="#0A1A1A">
                relevance
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
