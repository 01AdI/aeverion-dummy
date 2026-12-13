import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function DesignToDelivery() {
  return (
    <section className="s iv ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2">From Design to Delivery.</h2>
            <p className="lead">A connected perspective across the decisions that shape development performance.</p>
            <p style={{ marginTop: '22px' } as CSSProperties}>
              <Link className="lk" href="/our-approach">
                Read the full approach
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
