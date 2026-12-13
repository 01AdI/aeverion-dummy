import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function DesignToDelivery() {
  return (
    <section className="s w ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2">From Design to Delivery.</h2>
            <p className="lead">Our Residential Development practice is built around a connected six-stage model.</p>
            <div className="mi">
              <div className="up">Across every stage</div>
              <b>Management Intelligence &amp; Decision Support</b>
            </div>
            <p style={{ marginTop: '18px' } as CSSProperties}>One perspective across the development journey.</p>
            <p style={{ marginTop: '14px' } as CSSProperties}>
              <Link className="lk" href="/our-approach">
                Discover the Aeverion Approach
              </Link>
            </p>
          </div>
          <div className="rv">
            <div className="sgs">
              <div>
                <span className="num">01</span>
                <b>Discover</b>
                <span className="t">Understand before deciding.</span>
              </div>
              <div>
                <span className="num">02</span>
                <b>Design</b>
                <span className="t">Shape the right product.</span>
              </div>
              <div>
                <span className="num">03</span>
                <b>Define</b>
                <span className="t">Give the opportunity meaning.</span>
              </div>
              <div>
                <span className="num">04</span>
                <b>Demand</b>
                <span className="t">Take it intelligently to market.</span>
              </div>
              <div>
                <span className="num">05</span>
                <b>Drive</b>
                <span className="t">Turn demand into business momentum.</span>
              </div>
              <div>
                <span className="num">06</span>
                <b>Deliver</b>
                <span className="t">Extend the relationship beyond the transaction.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
