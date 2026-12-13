export default function MasterBrand() {
  return (
    <section className="s w ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2">One master brand. Room to grow.</h2>
            <p className="lead">
              Aeverion is the corporate master brand. It owns the larger idea: Building value across the real estate journey.
            </p>
            <p>Each business vertical then owns its own proposition, capabilities and operating model.</p>
          </div>
          <div className="rv">
            <svg className="svgv" viewBox="0 0 342 250" aria-label="Aeverion as one master brand with Land and Residential Development">
              <rect x="96" y="10" width="150" height="38" fill="#0A1A1A" />
              <text x="171" y="34" fontSize="11" fontWeight="600" textAnchor="middle" fill="#F5F2EB" letterSpacing="2.5">
                AEVERION
              </text>
              <path
                className="dg"
                pathLength="1"
                d="M171 48 V90 M171 90 H111 V130 M171 90 H231 V130"
                fill="none"
                stroke="#C4923A"
                strokeWidth="1.6"
              />
              <rect x="63" y="130" width="96" height="70" fill="var(--card)" stroke="#C4923A" strokeDasharray="0" />
              <text x="111" y="170" fontSize="13" fontWeight="500" textAnchor="middle" fill="#0A1A1A">
                Land
              </text>
              <text x="111" y="188" fontSize="9" textAnchor="middle" fill="#86621F" letterSpacing="1.5">
                VERTICAL
              </text>
              <rect x="183" y="130" width="96" height="70" fill="var(--card)" stroke="#C4923A" strokeDasharray="0" />
              <text x="231" y="170" fontSize="13" fontWeight="500" textAnchor="middle" fill="#0A1A1A">
                Residential
              </text>
              <text x="231" y="188" fontSize="9" textAnchor="middle" fill="#86621F" letterSpacing="1.5">
                VERTICAL
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
