import type { CSSProperties } from 'react';

export default function Partnership() {
  return (
    <section className="s iv ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2 sm">Different developments require different forms of partnership.</h2>
            <p>There is no universal operating model for every development.</p>
            <p>
              The nature of the opportunity, capability of the existing organisation, stage of development and commercial priorities
              determine where Aeverion can contribute most effectively.
            </p>
            <p>Our engagements can therefore take different forms.</p>
          </div>
          <div className="rv">
            <div className="ws flow">
              <div className="st">
                <div className="up">01</div>
                <b>Advisory</b>
                <p className="tg">When the decision requires perspective.</p>
                <p>
                  Aeverion contributes strategic thinking, market intelligence and specialist expertise around defined business and
                  development priorities.
                </p>
              </div>
              <div className="st">
                <div className="up">02</div>
                <b>Execution</b>
                <p className="tg">When strategy requires disciplined translation.</p>
                <p>
                  Aeverion brings the relevant capabilities together to translate agreed strategies into market, sales and customer
                  initiatives.
                </p>
              </div>
              <div className="st">
                <div className="up">03</div>
                <b>Integrated Partnership</b>
                <p className="tg">When continuity across functions matters.</p>
                <p>
                  Aeverion works alongside developer leadership and specialist partners across multiple stages of the development journey,
                  helping maintain alignment between strategic intent and commercial execution.
                </p>
              </div>
            </div>
            <p style={{ marginTop: '22px' } as CSSProperties}>
              <b style={{ fontWeight: '600' } as CSSProperties}>The form of engagement may vary.</b>
              <br />
              The perspective remains connected.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
