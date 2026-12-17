// Signature mark: the S's opening curl, the signature's sharp arrow wedge,
// one continuous stroke into the W, and the loop above.
const MARK_PATH = 'M60 24 C48 12 20 14 22 30 C23 39 33 43 44 49 L64 58 L10 84 L72 72 L80 42 L90 72 L102 48 L114 72 L130 28';

export const LogoMark = ({ className = '', strokeWidth = 8 }) => (
  <svg viewBox="4 6 132 84" className={className} fill="none" aria-hidden="true">
    <path d={MARK_PATH} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="105" cy="16" r="6.5" stroke="currentColor" strokeWidth={strokeWidth * 0.7} />
  </svg>
);

const Logo = ({ className = '' }) => (
  <span className={`rounded-xl bg-eerieBlack text-flashWhite flex items-center justify-center ${className}`}>
    <LogoMark className="w-[76%]" strokeWidth={9} />
  </span>
);

export default Logo;
