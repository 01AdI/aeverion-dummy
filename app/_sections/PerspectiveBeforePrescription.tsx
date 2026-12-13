import type { CSSProperties } from 'react';

export default function PerspectiveBeforePrescription() {
  return (
    <section className="s w ">
      <div className="wrap">
        <div className="split">
          <div className="rv">
            <h2 className="h2">Perspective before prescription.</h2>
            <p className="lead">There is rarely one answer that applies to every development.</p>
            <p style={{ maxWidth: '36em' } as CSSProperties}>
              The right intervention depends on the opportunity, market, development stage and business objective.
            </p>
            <p style={{ maxWidth: '36em' } as CSSProperties}>
              Aeverion combines strategic advisory with specialist execution, participating where our perspective and capabilities can
              create meaningful value.
            </p>
          </div>
          <div className="rv">
            <div className="p-fader" data-fader="">
              <div className="lbls">
                <button type="button" className="on">
                  Advisory
                </button>
                <button type="button" className="">
                  Execution
                </button>
                <button type="button" className="">
                  Integration
                </button>
              </div>
              <div className="track">
                <i className="fill" />
                <i className="knob" />
              </div>
              <p
                className="say"
                data-say=""
                data-t={
                  '["<b>Advisory</b> when the decision requires perspective.", "<b>Execution</b> when strategy requires momentum.", "<b>Integration</b> when the opportunity requires continuity."]'
                }
                aria-live="polite"
              >
                <b>Advisory</b> when the decision requires perspective.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
