import { motion } from 'framer-motion';
import { styles } from '../styles';
import { achievements } from '../constants';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AchievementCard = ({ a, index }) => (
  <motion.div
    variants={fadeIn('up', 'spring', (index % 3) * 0.15, 0.75)}
    className="group bg-[#eaeaec] rounded-[20px] p-5 flex flex-col
    shadow-[rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.05)_0px_4px_6px_-2px]">
    {a.thumb && (
      <a
        href={a.certificate}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open certificate: ${a.title}, ${a.org}`}
        className="block relative overflow-hidden rounded-[12px] bg-flashWhite aspect-[1.42] mb-5">
        <img
          src={a.thumb}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition duration-500"
        />
      </a>
    )}
    <div className="px-1 flex flex-col flex-1">
      {a.date && (
        <p className="text-taupe font-poppins text-[13px] uppercase tracking-[2px]">{a.date}</p>
      )}
      <h3 className="mt-2 text-jetLight font-beckman text-[22px] tracking-[1px] leading-tight">{a.title}</h3>
      <p className="text-dim font-poppins font-semibold text-[14px] mt-1">{a.org}</p>
      <p className="text-jetLight font-poppins text-[14px] leading-[22px] mt-3">{a.text}</p>
      {a.certificate && (
        <a
          href={a.certificate}
          target="_blank"
          rel="noreferrer"
          className="mt-auto pt-5 inline-flex items-center gap-2 self-start font-poppins font-semibold text-[13px]
          uppercase tracking-[2px] text-eerieBlack hover:text-battleGray transition">
          View certificate <ArrowIcon />
        </a>
      )}
    </div>
  </motion.div>
);

const Achievements = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Awards & leadership</p>
      <h2 className={styles.sectionHeadText}>Achievements.</h2>
    </motion.div>

    <div className="mt-14 grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
      {achievements.map((a, index) => (
        <AchievementCard key={a.title + a.org} a={a} index={index} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Achievements, 'achievements');
