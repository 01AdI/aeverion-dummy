import type { CSSProperties } from 'react';

export default function OpportunityLayers() {
  return (
    <section className="s w gl">
      <div className="wrap">
        <div className="split3">
          <div className="rv">
            <h2 className="h2">Opportunity is only the beginning.</h2>
            <p>Every real estate opportunity carries a set of possibilities.</p>
          </div>
          <div className="rv">
            <svg className="pv" viewBox="0 0 342 360" role="img" aria-label="Eight layers lifting off one plot">
              <g className="p-ex" style={{ '--o': '0px', animationDelay: '0.0s' } as CSSProperties}>
                <path
                  d="M150 304.0 L238.0 330 L150 356.0 L62.0 330Z"
                  fill="#C4923A"
                  fillOpacity="0.050"
                  stroke="#C4923A"
                  strokeOpacity="0.45"
                />
                <g className="lb">
                  <path d="M240 330 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="333.5" fontSize="11" fill="#cdd6d4">
                    Land
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '36px', animationDelay: '0.12s' } as CSSProperties}>
                <path
                  d="M150 268.0 L238.0 294 L150 320.0 L62.0 294Z"
                  fill="#C4923A"
                  fillOpacity="0.085"
                  stroke="#C4923A"
                  strokeOpacity="0.52"
                />
                <g className="lb">
                  <path d="M240 294 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="297.5" fontSize="11" fill="#cdd6d4">
                    Location
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '72px', animationDelay: '0.24s' } as CSSProperties}>
                <path
                  d="M150 232.0 L238.0 258 L150 284.0 L62.0 258Z"
                  fill="#C4923A"
                  fillOpacity="0.120"
                  stroke="#C4923A"
                  strokeOpacity="0.59"
                />
                <g className="lb">
                  <path d="M240 258 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="261.5" fontSize="11" fill="#cdd6d4">
                    Market
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '108px', animationDelay: '0.36s' } as CSSProperties}>
                <path
                  d="M150 196.0 L238.0 222 L150 248.0 L62.0 222Z"
                  fill="#C4923A"
                  fillOpacity="0.155"
                  stroke="#C4923A"
                  strokeOpacity="0.66"
                />
                <g className="lb">
                  <path d="M240 222 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="225.5" fontSize="11" fill="#cdd6d4">
                    Product
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '144px', animationDelay: '0.48s' } as CSSProperties}>
                <path
                  d="M150 160.0 L238.0 186 L150 212.0 L62.0 186Z"
                  fill="#C4923A"
                  fillOpacity="0.190"
                  stroke="#C4923A"
                  strokeOpacity="0.73"
                />
                <g className="lb">
                  <path d="M240 186 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="189.5" fontSize="11" fill="#cdd6d4">
                    Proposition
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '180px', animationDelay: '0.6s' } as CSSProperties}>
                <path
                  d="M150 124.0 L238.0 150 L150 176.0 L62.0 150Z"
                  fill="#C4923A"
                  fillOpacity="0.225"
                  stroke="#C4923A"
                  strokeOpacity="0.80"
                />
                <g className="lb">
                  <path d="M240 150 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="153.5" fontSize="11" fill="#cdd6d4">
                    Demand
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '216px', animationDelay: '0.72s' } as CSSProperties}>
                <path
                  d="M150 88.0 L238.0 114 L150 140.0 L62.0 114Z"
                  fill="#C4923A"
                  fillOpacity="0.260"
                  stroke="#C4923A"
                  strokeOpacity="0.87"
                />
                <g className="lb">
                  <path d="M240 114 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="117.5" fontSize="11" fill="#cdd6d4">
                    Conversion
                  </text>
                </g>
              </g>
              <g className="p-ex" style={{ '--o': '252px', animationDelay: '0.84s' } as CSSProperties}>
                <path
                  d="M150 52.0 L238.0 78 L150 104.0 L62.0 78Z"
                  fill="#C4923A"
                  fillOpacity="0.295"
                  stroke="#C4923A"
                  strokeOpacity="0.94"
                />
                <g className="lb">
                  <path d="M240 78 H262" stroke="#C4923A" strokeOpacity=".5" />
                  <text x="268" y="81.5" fontSize="11" fill="#cdd6d4">
                    Experience
                  </text>
                </g>
              </g>
            </svg>
          </div>
          <div className="rv">
            <ul className="poss">
              <li>The potential of the land.</li>
              <li>The character of the location.</li>
              <li>The needs of the market.</li>
              <li>The relevance of the product.</li>
              <li>The strength of the proposition.</li>
              <li>The ability to create demand.</li>
              <li>The discipline to convert it.</li>
            </ul>
            <p className="strong">And the experience that follows.</p>
            <p>
              Aeverion brings these considerations into a more connected perspective, helping transform possibility into considered
              development outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
