import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function Hero() {
  return (
    <header className="hero">
      <div className="photo" aria-hidden="true">
        <img src="assets/img/home_hero.jpeg" alt="" fetchPriority="high" decoding="async" />
      </div>
      <div className="shade2" />
      <svg className="arc" viewBox="0 0 390 320" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hg" x1="0" x2="1">
            <stop offset="0" stopColor="#C4923A" />
            <stop offset=".5" stopColor="#DDB45F">
              <animate attributeName="offset" values=".12;.88;.12" dur="9s" repeatCount="indefinite" />
            </stop>
            <stop offset="1" stopColor="#B18C54" />
          </linearGradient>
          <linearGradient id="hgl" x1="0" x2="1" gradientTransform="translate(-1 0)">
            <stop offset="0" stopColor="#FFF1C9" stopOpacity="0" />
            <stop offset=".42" stopColor="#FFF1C9" stopOpacity="0" />
            <stop offset=".5" stopColor="#FFF1C9" stopOpacity=".95" />
            <stop offset=".58" stopColor="#FFF1C9" stopOpacity="0" />
            <stop offset="1" stopColor="#FFF1C9" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-1 0;1 0;1 0"
              keyTimes="0;.38;1"
              dur="7s"
              begin="2.2s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
        <path
          className="arcp"
          d="M-10 262 C120 252 270 182 400 14"
          fill="none"
          stroke="url(#hg)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="arcg"
          d="M-10 262 C120 252 270 182 400 14"
          fill="none"
          stroke="url(#hgl)"
          strokeWidth="11"
          strokeOpacity=".28"
          vectorEffect="non-scaling-stroke"
        />
        <path
          className="arcg"
          d="M-10 262 C120 252 270 182 400 14"
          fill="none"
          stroke="url(#hgl)"
          strokeWidth="3.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="wrap" style={{ paddingTop: '8vh' } as CSSProperties}>
        <h1>Building value across the real estate journey.</h1>
        <div className="hl">
          <p>
            Aeverion brings together strategic perspective, market intelligence and integrated capabilities across the real estate value
            chain.
          </p>
        </div>
        <div className="btns hb">
          <Link className="btn ghost" href="/connect">
            Connect With Us
          </Link>
        </div>
      </div>
    </header>
  );
}
