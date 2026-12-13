import type { CSSProperties } from 'react';

export default function InterconnectedDecisions() {
  return (
    <section className="s w ">
      <div className="wrap">
        <div className="split3">
          <div className="rv">
            <h2 className="h2 sm">Residential development is a sequence of interconnected decisions.</h2>
          </div>
          <div className="rv">
            <div className="p-terr flow">
              <div className="p-tr">
                <span>01</span>
                <p>What gets built influences who it is relevant to.</p>
              </div>
              <div className="p-tr">
                <span>02</span>
                <p>Who it is relevant to influences how it should be positioned.</p>
              </div>
              <div className="p-tr">
                <span>03</span>
                <p>Positioning influences how the market understands value.</p>
              </div>
              <div className="p-tr">
                <span>04</span>
                <p>That understanding influences demand.</p>
              </div>
              <div className="p-tr">
                <span>05</span>
                <p>Demand affects sales, pricing and inventory.</p>
              </div>
              <div className="p-tr">
                <span>06</span>
                <p>And the customer experience determines the relationship that continues beyond the sale.</p>
              </div>
            </div>
          </div>
          <div className="rv">
            <p style={{ marginTop: '8px', maxWidth: '36em' } as CSSProperties}>
              Aeverion works alongside developers to bring greater continuity across this journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
