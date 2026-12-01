import passportPhoto from "@/assets/photos/citizenship/turkish-passport.jpg";

// A real Turkish passport cover.
// Photo: "Turkish e-passport" by Boy from far, Wikimedia Commons, CC BY-SA 3.0
// (https://commons.wikimedia.org/wiki/File:Turkish_e-passport.jpg). The credit
// is shown on the citizenship page as the licence requires.
const PassportMock = ({ className = "" }: { className?: string; mini?: boolean }) => (
  <img
    src={passportPhoto}
    alt="Turkish passport"
    loading="lazy"
    className={`aspect-[1344/1893] rounded-[10px] object-cover shadow-[0_30px_60px_-20px_rgba(60,10,20,0.6)] ${className}`}
  />
);

export const PASSPORT_CREDIT = {
  text: "Passport photo: Boy from far, Wikimedia Commons, CC BY-SA 3.0",
  href: "https://commons.wikimedia.org/wiki/File:Turkish_e-passport.jpg",
};

export default PassportMock;
