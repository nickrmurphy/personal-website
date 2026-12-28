// Three layers of hills that close every page. Purely decorative, so it stretches to any width.
export function Hills() {
  return (
    <svg
      viewBox="0 0 1200 270"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block w-full h-[clamp(150px,20vw,270px)]"
    >
      <path
        className="fill-eb-hill-far"
        d="M0 90C150 20 260 30 420 80S700 130 860 60S1090 20 1200 60V271H0Z"
      />
      <path
        className="fill-eb-hill-mid"
        d="M0 150C180 90 330 110 520 150S880 180 1200 110V271H0Z"
      />
      <path
        className="fill-eb-hill-near"
        d="M0 226C260 170 420 190 640 216S1000 236 1200 190V271H0Z"
      />
    </svg>
  );
}
