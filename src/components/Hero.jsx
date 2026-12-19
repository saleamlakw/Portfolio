import { motion } from 'framer-motion';
import { styles } from '../styles';
import { personal } from '../constants';
import { profile, Icon } from '../assets';

const heroStats = [
  { value: '2x ACPC', label: 'Finalist 2024 & 2026' },
  { value: '1,500+', label: 'Problems solved on LeetCode & Codeforces' },
  { value: '100+', label: 'Students taught & mentored in DSA and programming' },
  { value: '3.87/4', label: 'CGPA, Very Great Distinction' },
  { value: '2nd', label: 'Highest national entrance exam score in BG region' },
];

const marqueeItems = [
  'Competitive Programming',
  'AI Training',
  'Full-Stack Development',
  'DSA',
  'AI Model Evaluation',
  'System Design',
  'Mobile Development',
  'Benchmark Design',
  'Teaching and Mentoring',
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: 'easeOut', delay },
});

const Buttons = ({ dark = false }) => (
  <div className="flex flex-wrap gap-3">
    <a
      href="#projects"
      className={`font-beckman uppercase tracking-[2px] text-[14px] sm:text-[16px] px-6 py-4 rounded-[10px]
      transition duration-200 ${
        dark
          ? 'bg-flashWhite text-eerieBlack hover:bg-battleGray'
          : 'bg-eerieBlack text-timberWolf hover:bg-battleGray hover:text-eerieBlack'
      }`}>
      View my work
    </a>
    <a
      href={personal.resume}
      target="_blank"
      rel="noreferrer"
      className={`font-beckman uppercase tracking-[2px] text-[14px] sm:text-[16px] px-6 py-[14px] rounded-[10px]
      border-2 flex items-center gap-2 transition duration-200 ${
        dark
          ? 'border-flashWhite text-flashWhite hover:bg-flashWhite hover:text-eerieBlack'
          : 'border-eerieBlack text-eerieBlack hover:bg-eerieBlack hover:text-timberWolf'
      }`}>
      Resume <Icon name="download" className="w-5 h-5" />
    </a>
  </div>
);

/* ------------------------------------------------------------------ */
/* Arch: editorial split with the portrait breaking out of an arch      */
/* ------------------------------------------------------------------ */
const SpinBadge = () => (
  <div className="absolute -left-10 bottom-16 sm:-left-14 w-[124px] h-[124px] sm:w-[140px] sm:h-[140px] z-30 rounded-full bg-flashWhite shadow-card flex items-center justify-center">
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full spin-slow" aria-hidden="true">
      <defs>
        <path id="badge-circle" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
      </defs>
      <text fontFamily="Poppins, sans-serif" fontSize="12.6" fontWeight="600" letterSpacing="2.6" fill="#1f1f1f">
        <textPath href="#badge-circle" textLength="450" lengthAdjust="spacing">SOFTWARE ENGINEER • COMPETITIVE PROGRAMMER • </textPath>
      </text>
    </svg>
    <span className="font-mova text-eerieBlack text-[26px]">&lt;/&gt;</span>
  </div>
);

const ArchHero = () => (
  <section className="relative w-full bg-flashWhite overflow-hidden">
    <div
      className={`relative ${styles.paddingX} max-w-7xl mx-auto min-h-[100svh] pt-[110px] pb-[100px]
      grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-14`}>
      <div className="min-w-0">

        <motion.h1 {...fadeUp(0.12)} className="font-mova uppercase text-eerieBlack leading-[0.9] text-[14vw] sm:text-[12vw] lg:text-[8.4vw] xl:text-[124px]">
          {personal.name}
        </motion.h1>
        <motion.p {...fadeUp(0.18)} className="outline-text font-mova uppercase leading-[0.95] text-[8vw] sm:text-[7vw] lg:text-[4.6vw] xl:text-[68px]">
          Wendmnew
        </motion.p>

        <motion.p {...fadeUp(0.26)} className="mt-6 font-poppins text-dim text-[16px] sm:text-[18px] leading-[30px] max-w-[600px]">
          {personal.tagline}
        </motion.p>

        <motion.div {...fadeUp(0.32)} className="mt-9">
          <Buttons />
        </motion.div>

        <motion.ul {...fadeUp(0.4)} className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-10 gap-y-7 max-w-[640px]">
          {heroStats.map((s) => (
            <li key={s.label} className="min-w-0 border-l-2 border-eerieBlack pl-4">
              <p className="font-mova text-eerieBlack text-[22px] sm:text-[30px] leading-none whitespace-nowrap">{s.value}</p>
              <p className="font-poppins text-dim text-[10px] sm:text-[11px] uppercase tracking-[1.2px] leading-[15px] mt-2 break-words">{s.label}</p>
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div {...fadeUp(0.2)} className="relative justify-self-center w-[min(64vw,320px)] aspect-[3/4.2] mt-10 lg:mt-0">
        {/* the arch */}
        <div className="absolute inset-0 rounded-t-full bg-eerieBlack overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(244,244,246,0.18),transparent_60%)]" />
          <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] bg-[length:16px_16px]" />
        </div>
        <div className="absolute -inset-3 rounded-t-full border border-[#c4c4c9]" />
        {/* portrait breaks out of the top of the arch */}
        <img
          src={profile}
          alt={personal.fullName}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[112%] w-auto max-w-none z-10 hero-portrait"
        />
        <SpinBadge />
      </motion.div>
    </div>

    {/* skills marquee */}
    <div className="absolute bottom-0 left-0 right-0 bg-eerieBlack py-4 overflow-hidden z-20">
      <div className="marquee flex w-max gap-10">
        {[...marqueeItems, ...marqueeItems].map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-mova uppercase text-timberWolf text-[20px] sm:text-[24px] tracking-[2px] whitespace-nowrap">
            {m}
            <span className="text-battleGray text-[16px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default ArchHero;
