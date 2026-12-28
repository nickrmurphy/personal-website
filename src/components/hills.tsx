// A low sun behind two layers of hills, closing every page. Purely decorative. The hills stretch
// to any width, so the sun sits outside the SVG to stay round.
export function Hills() {
  return (
    <div aria-hidden="true" className="relative h-[clamp(150px,20vw,270px)]">
      <div className="absolute left-1/2 top-[30%] size-[clamp(56px,7vw,96px)] -translate-1/2 rounded-full bg-eb-accent" />
      <svg viewBox="0 0 1200 270" preserveAspectRatio="none" className="relative block size-full">
        <path
          className="fill-eb-green"
          d="M0 90C150 20 260 30 420 80S700 130 860 60S1090 20 1200 60V271H0Z"
        />
        <path
          className="fill-eb-green-light"
          d="M0 190C240 120 420 140 640 176S1000 206 1200 146V271H0Z"
        />
      </svg>
    </div>
  );
}
