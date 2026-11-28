// A simple drawn passport in the burgundy of the Turkish passport (and of
// the Voi brand). Not a reproduction of the official cover: just the colour,
// a crescent and star, and the words.
const PassportMock = ({ className = "", mini = false }: { className?: string; mini?: boolean }) => (
  <div
    className={`relative aspect-[5/7] rounded-[14px] bg-gradient-to-br from-[#7a1f2b] via-[#5e1520] to-[#3f0d15] shadow-[0_30px_60px_-20px_rgba(60,10,20,0.55)] ${className}`}
    aria-hidden="true"
  >
    <div className="absolute inset-y-0 left-0 w-3 rounded-l-[14px] bg-black/20" />
    <div className="absolute inset-0 flex flex-col items-center justify-between py-[12%] text-[#d9b977]">
      {mini ? (
        <div className="text-center font-serif text-[5px] uppercase tracking-[1px]">Türkiye</div>
      ) : (
        <div className="text-center font-serif text-[clamp(9px,1.4vw,13px)] uppercase leading-relaxed tracking-[2px]">
          Türkiye Cumhuriyeti
          <br />
          Republic of Türkiye
        </div>
      )}
      <svg viewBox="0 0 100 100" className="w-[38%]">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="44" cy="50" r="24" fill="currentColor" />
        <circle cx="50" cy="50" r="19.5" fill="#5e1520" />
        <polygon
          fill="currentColor"
          points="61.0,50.0 67.8,47.6 67.9,40.5 72.2,46.2 79.1,44.1 75.0,50.0 79.1,55.9 72.2,53.8 67.9,59.5 67.8,52.4"
        />
      </svg>
      {mini ? (
        <div className="text-center font-serif text-[6px] uppercase tracking-[1.5px]">Pasaport</div>
      ) : (
        <div className="text-center font-serif text-[clamp(11px,1.8vw,17px)] uppercase tracking-[4px]">
          Pasaport
          <div className="mt-1 text-[0.7em] tracking-[3px] opacity-80">Passport</div>
        </div>
      )}
    </div>
  </div>
);

export default PassportMock;
