import { motion } from 'framer-motion';
import { styles } from '../styles';
import { education } from '../constants';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';

const EducationCard = ({ item, index }) => (
  <motion.div
    variants={fadeIn('up', 'spring', index * 0.25, 0.75)}
    className="group relative bg-[#eaeaec] rounded-[24px] px-7 sm:px-9 pb-9 pt-16 flex flex-col
    shadow-[rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.05)_0px_4px_6px_-2px]">
    {/* faint watermark of the school's mark */}
    <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none">
      <img
        src={item.logo}
        alt=""
        aria-hidden="true"
        className="absolute -right-10 -bottom-10 w-[240px] opacity-[0.04] grayscale"
      />
    </div>

    {/* round badge sitting on the card edge, like the timeline icons */}
    <div
      className="absolute -top-11 sm:left-9 left-7 w-[88px] h-[88px] rounded-full flex items-center justify-center
      overflow-hidden edu-badge transition-transform duration-300 group-hover:-translate-y-1"
      style={{ background: item.badgeBg }}>
      <img src={item.logo} alt={`${item.short} logo`} className={`${item.badgeFit} object-contain`} />
    </div>

    <div className="absolute top-5 sm:right-9 right-7 text-right">
      <p className="text-taupe font-poppins text-[12px] sm:text-[13px] uppercase tracking-[2px]">{item.date}</p>
      <p className="text-dim font-poppins text-[12px] sm:text-[13px] mt-1">{item.location}</p>
    </div>

    <h3 className="relative mt-6 text-jetLight font-beckman sm:text-[26px] text-[21px] tracking-[1px] leading-tight">
      {item.degree}
    </h3>
    <p className="relative text-dim font-poppins font-semibold text-[15px] mt-1">{item.school}</p>

    <ul className="relative mt-4 list-disc ml-5 space-y-1">
      {item.highlights.map((h) => (
        <li key={h} className="text-jetLight font-poppins text-[14px] leading-[22px]">
          {h}
        </li>
      ))}
    </ul>

    <p className="relative mt-6 text-taupe font-poppins text-[12px] uppercase tracking-[2px] font-semibold">
      Classes
    </p>
    <div className="relative mt-3 flex flex-wrap gap-2">
      {item.courses.map((c) => (
        <span
          key={c}
          className="text-[12.5px] font-poppins text-jetLight bg-flashWhite border border-[#d4d4d8]
          px-3 py-1.5 rounded-full">
          {c}
        </span>
      ))}
    </div>
  </motion.div>
);

const Education = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Where I learned</p>
      <h2 className={styles.sectionHeadText}>Education.</h2>
    </motion.div>

    <div className="mt-24 grid lg:grid-cols-2 grid-cols-1 lg:gap-8 gap-20">
      {education.map((item, index) => (
        <EducationCard key={item.short} item={item} index={index} />
      ))}
    </div>
  </>
);

export default SectionWrapper(Education, 'education');
